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
import analyticsRoutes from './routes/analytics.route'

const app = express();
connectDB();

app.use(
  cors({
    origin: `${process.env.FRONTEND_URL || "http://localhost:5173"}`,
    credentials: true,
  })
);

import { Request, Response, NextFunction } from "express";
import { apiLimiter } from "./middlewares/rateLimit.middleware";

export const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.log("\n========== Incoming Request ==========");
  console.log("Time      :", new Date().toLocaleString());
  // console.log("Method    :", req.method);
  console.log("URL       :", req.originalUrl);
  // console.log("IP        :", req.ip);
  // console.log("Headers   :", req.headers);
  // console.log("Query     :", req.query);
  // console.log("Params    :", req.params);
  // console.log("Body      :", req.body);
  // console.log("======================================\n");

  next();
};


app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(requestLogger);

app.use("/api/v1/", apiLimiter); 
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/interview", interviewRoutes);
app.use("/api/v1/question", questionRoutes);
app.use("/api/v1/health", healthRoutes);
app.use("/api/v1/analytics", analyticsRoutes);

export default app;