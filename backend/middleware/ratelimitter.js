import { redis } from "../server.js";

export const rateLimitter = async (req, res, next) => {
    const IP = req.ip;
    const key = `rate_limit:${IP}`;
    const turn = await redis.incr(key);
    return res.json({message:`Turn is ${turn}`})
}