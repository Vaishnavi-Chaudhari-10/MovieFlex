
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function jsonResponse(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });
}

async function createSignature(
  orderId: string,
  paymentId: string,
  secret: string,
): Promise<string> {
  const encoder = new TextEncoder();

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(`${orderId}|${paymentId}`),
  );

  return Array.from(new Uint8Array(signature))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const razorpayKeyId = Deno.env.get("RAZORPAY_KEY_ID");
    const razorpayKeySecret = Deno.env.get("RAZORPAY_KEY_SECRET");

    if (!razorpayKeyId || !razorpayKeySecret) {
      return jsonResponse(
        { error: "Razorpay configuration is missing" },
        500,
      );
    }

    // Authenticate the logged-in user.
    const authHeader = req.headers.get("Authorization");

    if (!authHeader) {
      return jsonResponse({ error: "Authorization required" }, 401);
    }

    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: {
        headers: { Authorization: authHeader },
      },
    });

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return jsonResponse({ error: "Invalid or expired login" }, 401);
    }

    // Read Razorpay payment details.
    const body = await req.json();

    const orderId = String(body.razorpay_order_id || "");
    const paymentId = String(body.razorpay_payment_id || "");
    const receivedSignature = String(body.razorpay_signature || "");

    if (!orderId || !paymentId || !receivedSignature) {
      return jsonResponse(
        { error: "Missing Razorpay payment details" },
        400,
      );
    }

    // Verify the payment signature using the secret stored on Supabase.
    const expectedSignature = await createSignature(
      orderId,
      paymentId,
      razorpayKeySecret,
    );

    if (receivedSignature !== expectedSignature) {
      return jsonResponse({ error: "Invalid payment signature" }, 400);
    }

    // Authenticate requests to the Razorpay API.
    const razorpayAuth = `Basic ${
      btoa(`${razorpayKeyId}:${razorpayKeySecret}`)
    }`;

    // Fetch the order directly from Razorpay.
    const orderResponse = await fetch(
      `https://api.razorpay.com/v1/orders/${encodeURIComponent(orderId)}`,
      {
        headers: { Authorization: razorpayAuth },
      },
    );

    if (!orderResponse.ok) {
      return jsonResponse({ error: "Could not verify Razorpay order" }, 400);
    }

    const order = await orderResponse.json();

    // Ensure this order belongs to the logged-in user.
    if (order.notes?.user_id !== user.id) {
      return jsonResponse({ error: "Order does not belong to this user" }, 403);
    }

    // Fetch the payment directly from Razorpay.
    const paymentResponse = await fetch(
      `https://api.razorpay.com/v1/payments/${encodeURIComponent(paymentId)}`,
      {
        headers: { Authorization: razorpayAuth },
      },
    );

    if (!paymentResponse.ok) {
      return jsonResponse({ error: "Could not verify Razorpay payment" }, 400);
    }

    const payment = await paymentResponse.json();

    // Check payment status, order, amount and currency.
    if (
      payment.order_id !== orderId ||
      payment.status !== "captured" ||
      payment.amount !== order.amount ||
      payment.currency !== "INR" ||
      order.currency !== "INR"
    ) {
      return jsonResponse(
        { error: "Payment is not valid or has not been captured" },
        400,
      );
    }

    return jsonResponse({
      verified: true,
      paymentId: payment.id,
      orderId: order.id,
      amount: payment.amount,
      currency: payment.currency,
      message: "Payment verified successfully",
    });
  } catch (error) {
    console.error("Payment verification error:", error);

    return jsonResponse(
      { error: "Payment verification failed" },
      500,
    );
  }
});
