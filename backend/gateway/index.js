import express from "express";
import dotenv from "dotenv";
import proxy from "express-http-proxy";
dotenv.config();

const app = express();
app.use(express.json());

app.use("/auth", proxy("http://auth-service:3000"));
app.use("/orders", proxy("http://order-service:3001"));
app.use("/product", proxy("http://product-service:3002"));

const PORT = process.env.PORT || 8080;

app.listen(PORT, ()=>{
    console.log(`Server has been started on PORT ${PORT} and the name of ${process.env.NAME}`);
})

app.get("/", (req, res)=>{
    res.status(200).json({message:`Hello from ${process.env.NAME}`});
})