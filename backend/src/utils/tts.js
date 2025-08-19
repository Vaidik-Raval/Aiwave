// tts.js
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { OpenAI } from "openai";
import "dotenv/config";

// Required for ES module __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // or replace with your API key directly (not recommended)
});

async function generateSpeech(text, voice = "nova") {
  try {
    const mp3 = await openai.audio.speech.create({
      model: "tts-1", // or "tts-1-hd"
      voice: voice,   // options: "nova", "shimmer", "echo", "fable", "onyx", "alloy"
      input: text,
    });

    const buffer = Buffer.from(await mp3.arrayBuffer());

    const filePath = path.join(__dirname, "output.mp3");
    fs.writeFileSync(filePath, buffer);
    console.log("✅ Audio saved to output.mp3");
  } catch (error) {
    console.error("❌ Error generating speech:", error);
  }
}

// Example usage
generateSpeech("Welcome to the AI-powered podcast world!");
