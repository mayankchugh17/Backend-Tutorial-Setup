import express from "express";
import dotenv from "dotenv";
import { ChatGroq } from "@langchain/groq"


dotenv.config();

const app = express();
const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    temperature: 0,
    maxTokens: undefined,
    maxRetries: 2,
})


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server has been started on port ${PORT}`);
});


// async function main() {
//     try {
//         const interaction = await AI.interactions.create({
//           model: "gemini-helium",
//           input: "Hello My name is Mayank And you??",
          
//         });
//         console.log(interaction.output_text);
//     } catch (error) {
//         console.error(`AI error`, error)
//     }
// }

// await main();

app.post("/ai-response", async (req, res) => {
    try {
        const {input} = req.body;
        const aiMsg = await llm.invoke(input); 
        return res.status(201).json({"ai":aiMsg.content})
    } catch (error) {
        console.error("Ai Error", error)
    }
    
});


