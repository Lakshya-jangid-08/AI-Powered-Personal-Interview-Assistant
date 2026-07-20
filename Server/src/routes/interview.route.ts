import { Router } from "express";
import { 
    createInterview, 
    deleteInterview, 
    generateQuestions, 
    getAllInterviews, 
    getInterview, 
    getInterviewQuestions,
    completeInterview,
    getInterviewFeedback
} from "../controllers/interview.controller";
import {
  interviewLimiter,
  aiLimiter,
} from "../middlewares/rateLimit.middleware";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post('/', interviewLimiter, authMiddleware, createInterview);
router.get('/', authMiddleware, getAllInterviews);
router.get('/:id', authMiddleware, getInterview);
router.delete('/:id', authMiddleware, deleteInterview);
router.put('/:interviewId/complete', aiLimiter, authMiddleware, completeInterview);

// Generate AI Questions for an Interview
router.post("/generate/:interviewId", aiLimiter, authMiddleware, generateQuestions);

// Get all questions of an interview
router.get("/interview/:interviewId", authMiddleware, getInterviewQuestions);
router.get('/:id/feedback', getInterviewFeedback);


export default router;