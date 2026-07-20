import express from "express";
import { getDashboardAnalytics } from "../controllers/analytics.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
const router = express.Router();

router.get("/dashboard", authMiddleware, getDashboardAnalytics);

export default router;