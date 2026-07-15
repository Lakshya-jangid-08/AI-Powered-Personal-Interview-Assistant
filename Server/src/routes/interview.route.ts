import { Router } from "express";
import { 
    createInterview, 
    deleteInterview, 
    generateQuestions, 
    getAllInterviews, 
    getInterview, 
    getInterviewQuestions
} from "../controllers/interview.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post('/', authMiddleware, createInterview);
router.get('/', authMiddleware, getAllInterviews);
router.get('/:id', authMiddleware, getInterview);
router.delete('/:id', authMiddleware, deleteInterview);

// Generate AI Questions for an Interview
router.post("/generate/:interviewId", authMiddleware, generateQuestions);

// Get all questions of an interview
router.get("/interview/:interviewId", authMiddleware, getInterviewQuestions);


export default router;