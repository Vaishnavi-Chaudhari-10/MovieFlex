
import express from "express";
import cors from "cors";

const app = express();
const PORT = 3001;
const OLLAMA_URL = "http://127.0.0.1:11434";
const MODEL = "qwen2.5:7b-instruct";

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "MovieFlex AI backend is running!" });
});

app.get("/api/health", async (req, res) => {
  try {
    const response = await fetch(`${OLLAMA_URL}/api/tags`);
    const data = await response.json();

    res.json({
      ok: response.ok,
      model: MODEL,
      installedModels: (data.models || []).map((m) => m.name),
    });
  } catch (error) {
    res.status(503).json({
      error: "Ollama is not running. Open the Ollama app and try again.",
    });
  }
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [], context = "" } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Enter a message." });
    }

    const response = await fetch(`${OLLAMA_URL}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        stream: false,
        messages: [
          {
            role: "system",
            content: `You are MovieFlex's friendly movie assistant.
Give helpful, personalized movie recommendations.
Use this user context when available: ${context}`,
          },
          ...(Array.isArray(history) ? history.slice(-10) : []),
          { role: "user", content: message },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(502).json({
        error: data.error || "Ollama request failed.",
      });
    }

    res.json({
      reply: data.message?.content || "No response received.",
    });
  } catch (error) {
    res.status(503).json({
      error: "Could not connect to Ollama.",
      details: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`MovieFlex backend: http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});
