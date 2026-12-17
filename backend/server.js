import express from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/user.routes.js";
import connectDB from "./lib/db.js";
import Redis from "ioredis";
dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.listen(process.env.PORT || 8080, ()=>{
    console.log("Server has been started");
    connectDB();
})

export const redis = new Redis(process.env.REDIS_URL);

redis.on("connect", () => {
  console.log("Redis Connected!");
});
redis.on("ready", () => {
  console.log("Redis is ready to take commands!");
});
redis.on("error", (err) => {
  console.error("Redis Error:", err.message);
});

app.get("/", (req, res)=>{
    res.status(201).json({message:`Welcome to Dashboard from ${process.env.NAME}`});
})

app.use("/user", userRoutes);
