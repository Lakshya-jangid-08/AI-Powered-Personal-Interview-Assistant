import express from "express";
import { healthCheck, testAI } from "../controllers/health.controller";

const router = express.Router();

router.get("/health", healthCheck);
router.get("/test-ai", testAI);

export default router;