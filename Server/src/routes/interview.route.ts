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
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post('/', authMiddleware, createInterview);
router.get('/', authMiddleware, getAllInterviews);
router.get('/:id', authMiddleware, getInterview);
router.delete('/:id', authMiddleware, deleteInterview);
router.put('/:interviewId/complete', authMiddleware, completeInterview);

// Generate AI Questions for an Interview
router.post("/generate/:interviewId", authMiddleware, generateQuestions);

// Get all questions of an interview
router.get("/interview/:interviewId", authMiddleware, getInterviewQuestions);
router.get('/:id/feedback', getInterviewFeedback);


export default router;