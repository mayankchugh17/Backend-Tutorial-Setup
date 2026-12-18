import express from "express";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT;

app.listen(PORT || 8080, ()=>{
    console.log(`Server is listening on port ${PORT}`)
})

app.get("/", (req, res)=>{
    return res.status(200).json({message:"Hello from Product"})
})