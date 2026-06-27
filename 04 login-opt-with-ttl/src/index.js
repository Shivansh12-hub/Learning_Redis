import express from "express"
import Redis from "ioredis"

const app = express();
const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");
app.use(express.json());

function OTPKEY(phone) {
    return `otp${phone}`;
}

app.post("/otp", async (req, res) => {
    const {phone} = req.body;
    if (!phone) {
        return res.status(400).json({
            message:"phone no not found"
        })
    }
    const otp = Math.floor(10000 + Math.random() * 900000).toString();

    await redis.set(OTPKEY(phone), otp, "EX", 30)  // otp get expired in 30sec
    res.json({ message: "OTP send successfully", otp, phone });
})

app.post("/otp/verify", async (req, res) => {
    const {otp, phone} = req.body;
    const savedOtp = await redis.get(OTPKEY(phone));
    if (!savedOtp) {
        return res.status(400).json({
            message:"otp expired"
        })
    }
    if (otp !== savedOtp) {
        return res.status(400).json(
            {
                message:"Invalid otp"
            }
        )
    }

    // otp verified so deleting the redis storage
    await redis.del(OTPKEY(phone));

    res.json({
        message:"Otp verified successfully"
    })
})


app.get("/otp/:phone/ttl", async (req, res)=> {
    const ttl = await redis.ttl(OTPKEY(req.params.phone));
    res.json({ ttl });
})

app.listen(3000, () => {
    console.log("Server is runnig on port 3000");
});