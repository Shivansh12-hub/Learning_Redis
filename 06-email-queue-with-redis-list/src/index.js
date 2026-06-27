import express from "express";
import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

const QUEUE_KEY = "queue:emails";

const app = express();
app.use(express.json());

app.post("/emails", async (req, res) => {
    const job = {
        to: req.body.to,
        subject: req.body.subject || 'No subject',
        body: req.body.body || 'No content',
        createdAt : new Date().toISOString()
    }
    await redis.lpush(QUEUE_KEY, JSON.stringify(job));

    
    res.json({
        message: "Email sent ",
        job
    })
})

app.get("/email/process", async (req, res) => {
    const job = await redis.rpop(QUEUE_KEY);
    if (!job) {
        return res.status(401).json({
            message:"Job not found"
        })
    }
    const Rjob = JSON.parse(job);
    res.json({
        Rjob
    })
})

app.listen(3000, () => {
    console.log("server is started at port 3000");
})