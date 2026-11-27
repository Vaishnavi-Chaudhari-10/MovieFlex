
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const razorpayKeyId = Deno.env.get("RAZORPAY_KEY_ID");
    const razorpayKeySecret = Deno.env.get("RAZORPAY_KEY_SECRET");

    if (!razorpayKeyId || !razorpayKeySecret) {
      return json({ error: "Razorpay server keys are not configured" }, 500);
    }

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return json({ error: "Please sign in first" }, 401);
    }

    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });

    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return json({ error: "Invalid or expired login session" }, 401);
    }

    const body = await req.json();
    const seatCount = Number(body.seatCount);
    const movieTitle = String(body.movieTitle || "").trim();

    if (!Number.isInteger(seatCount) || seatCount < 1 || seatCount > 8) {
      return json({ error: "Select between 1 and 8 seats" }, 400);
    }

    if (!movieTitle || movieTitle.length > 150) {
      return json({ error: "Invalid movie title" }, 400);
    }

    // Server-controlled price: ₹250 per seat.
    const amount = seatCount * 25000;

    const credentials = btoa(`${razorpayKeyId}:${razorpayKeySecret}`);

    const razorpayResponse = await fetch(
      "https://api.razorpay.com/v1/orders",
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${credentials}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount,
          currency: "INR",
          receipt: `mf_${crypto.randomUUID().replaceAll("-", "").slice(0, 20)}`,
          notes: {
            user_id: user.id,
            movie_title: movieTitle,
            seat_count: String(seatCount),
          },
        }),
      },
    );

    const order = await razorpayResponse.json();

    if (!razorpayResponse.ok) {
      console.error("Razorpay order error:", order);
      return json({ error: "Could not create Razorpay order" }, 502);
    }

    return json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: razorpayKeyId,
    });
  } catch (error) {
    console.error("Create order error:", error);
    return json({ error: "Unable to create payment order" }, 500);
  }
});
