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

router.post('/', createInterview);
router.get('/', getAllInterviews);
router.get('/:id', getInterview);
router.delete('/:id', deleteInterview);

// Generate AI Questions for an Interview
router.post("/generate/:interviewId", authMiddleware, generateQuestions);

// Get all questions of an interview
router.get("/interview/:interviewId", authMiddleware, getInterviewQuestions);


export default router;