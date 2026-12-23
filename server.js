import express from "express";
import OpenAI from "openai";

const app = express();
const client = new OpenAI(); // reads OPENAI_API_KEY from the environment

app.use(express.json({ limit: "50kb" }));
app.use(express.static("public"));

app.post("/api/chat", async (req, res) => {
  const { messages } = req.body ?? {};
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "No messages" });
  }

  try {
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-6-astra",
      instructions: "You are a helpful assistant.", // your product's personality
      input: messages.slice(-20).map(({ role, content }) => ({
        role: role === "assistant" ? "assistant" : "user",
        content: String(content).slice(0, 4000),
      })),
      max_output_tokens: 2000,
    });
    res.json({ reply: response.output_text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Request failed" });
  }
});

app.listen(3000, () => console.log("http://localhost:3000"));
