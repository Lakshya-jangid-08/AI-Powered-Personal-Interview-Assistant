import express from "express";
import cors from "cors";
import cookieParser from 'cookie-parser'
import dotenv from "dotenv";
dotenv.config();

import connectDB from "./config/db";
import healthRoutes from './routes/health.route'
import userRoutes from './routes/user.route'
import interviewRoutes from './routes/interview.route'
import questionRoutes from './routes/question.route'
const app = express();
connectDB();

app.use(
  cors({
    origin: `${process.env.FRONTEND_URL}`,
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/users", userRoutes);
app.use("/api/v1/interview", interviewRoutes);
app.use("/api/v1/question", questionRoutes);
app.use("/api/v1/health", healthRoutes);

export default app;