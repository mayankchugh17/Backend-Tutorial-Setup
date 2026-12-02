import express from "express";
import { register, allUsers, redisUsers } from "../controllers/user.controller.js";
import { rateLimitter } from "../middleware/ratelimitter.js";
const userRoutes = express.Router();

userRoutes.get("/", allUsers);
userRoutes.get("/fetch-by-redis", rateLimitter,redisUsers);


userRoutes.post("/register", register);

export default userRoutes;