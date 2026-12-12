import express from "express";
import cors from "cors";
import cookieParser from 'cookie-parser'
import healthRoutes from './routes/health.route'
import userRoutes from './routes/user.route'
import interviewRoutes from './routes/interview.route'
import questionRoutes from './routes/question.route'
import analyticsRoutes from './routes/analytics.route'
import { apiLimiter } from "./middlewares/rateLimit.middleware";
import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();

app.use(
  cors({
    origin: `${process.env.FRONTEND_URL || "http://localhost:5173"}`,
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/", apiLimiter); 
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/interview", interviewRoutes);
app.use("/api/v1/question", questionRoutes);
app.use("/api/v1/health", healthRoutes);
app.use("/api/v1/analytics", analyticsRoutes);

app.use(errorMiddleware);

export default app;