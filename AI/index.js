import express from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const AI = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server has been started on port ${PORT}`);
});
async function main() {
    try {
        const interaction = await AI.interactions.create({
          model: "gemini-helium",
          input: "Hello My name is Mayank And you??",
        });
        console.log(interaction.output_text);
    } catch (error) {
        console.error(`AI error`, error)
    }
}

await main();
app.get("/", (req, res) => {
  res.status(201).json({ message: "Welcome to AI dashboard" });
});


