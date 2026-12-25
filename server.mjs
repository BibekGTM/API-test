import express from "express";
import { GoogleGenAI } from "@google/genai";

const app = express();
const ai = new GoogleGenAI({}); // reads GEMINI_API_KEY from .env

app.use(express.json());           // lets the server read JSON requests
app.use(express.static("public")); // serves your web page

app.post("/api/explain", async (req, res) => {
  const topic = req.body?.topic?.trim();
  if (!topic || topic.length > 500) {
    return res.status(400).json({ error: "Enter a topic (max 500 characters)." });
  }

  try {
    const interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
            system_instruction:
        req.body.mode === "quiz"
          ? "Write 5 multiple-choice questions on the topic. Put all the answers at the very end."
          : "You are a study tutor. Explain simply, give one example, then ask one check question.",
      input: topic,
    });
    res.json({ answer: interaction.output_text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "The AI request failed. Try again shortly." });
  }
});

app.listen(3000, () => console.log("http://localhost:3000"));