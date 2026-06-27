import express from "express";
import Redis from "ioredis"

const app = express();
const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");
app.use(express.json());
 

// saving as json require 
app.post("/user/:id/json",async (req, res) => {
    await redis.set(`user:${req.params.id}:json`, JSON.stringify(req.body));   // stringify karna padega single se jyada data lene le liye
    res.json({ SavedAs: 'json' });
})

app.get("/user/:id?/json",async (req, res) => {
    const data = await redis.get(`user:${req.params.id}:json`);
    res.json({ user: data ? JSON.parse(data) : null });
})

app.post("/user/:id/hash", async (req, res) => {
    await redis.hset(`user:${req.params.id}:hash`, req.body);    // yha stringify nhi karna padega
    res.json({ SavedAs: "hash" });
})

app.get("/user/:id/hash",async (req, res) => {
    const data = await redis.hgetall(`user:${req.params.id}:hash`);
    res.json({ user: data });
})

app.listen(3000, () => {
    console.log("server is running on 3000");
})