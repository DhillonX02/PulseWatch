import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors());
app.use(express());

const PORT = process.env.PORT || 5000;

app.get("/",(_req,res) => {
    res.json({
        message:"Welcome to PulseWatch API",
        status:"running",
    });
});

app.get("/health",(_req,res) => {
    res.status(200).json({
        status:"healthy",
        service: "pulsewatch-backend",
    });
});


app.listen(PORT,() => {
    console.log(`PulseWatch API running on port ${PORT}`);
});