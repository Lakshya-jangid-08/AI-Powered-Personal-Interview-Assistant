import { Router } from "express";

import { authMiddleware } from "../middlewares/auth.middleware";

import {
  getQuestion,
  submitAnswer,
  deleteQuestion,
} from "../controllers/question.controller";

const router = Router();

// Get a single question
router.get("/:questionId", authMiddleware, getQuestion);

// Submit answer
router.post("/:questionId/answer", authMiddleware, submitAnswer);

// Delete question
router.delete("/:questionId", authMiddleware, deleteQuestion);

export default router;