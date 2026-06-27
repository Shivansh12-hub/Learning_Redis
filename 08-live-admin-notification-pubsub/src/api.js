import express from "express";
import Redis from "redis"

const app = express();

app.use(express.json());

const publisher = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

app.post("notification", async (req, res) => {
    const payload = {
        title: req.body.title,
        createdAt: new Date().toISOString(),
    }
    const receiver = await publisher.publish("notification", JSON.stringify(payload));
    res.json({message: `Notification sent to ${receivers} subscriber`})
})


app.listen(3000,() => {
    console.log("server is running 3000");
})