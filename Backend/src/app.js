import "dotenv/config"; // <-- Loads .env BEFORE all other imports run
import express from "express";
import connectDB from "./config/db.js";
import authRouter from "./routes/auth.route.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import interviewRouter from "./routes/interview.route.js";

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(cookieParser());

connectDB();

app.use("/api/auth", authRouter);
app.use("/api/interview", interviewRouter);

export default app;