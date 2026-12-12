import { NextFunction, Request, Response } from "express";
import { InterviewModel } from "../models/interview.model";
import { QuestionModel } from "../models/question.model";
import { evaluateCompletedInterview, generateInterviewQuestions } from "../services/ai.service";
import { UserModel } from "../models/user.model";
import { calculateCategoryScores } from "../utils/calculateCategoryScores";
import { getRatingChange } from "../utils/rating";
import { AppError } from "../utils/appError";
import { invalidateDashboardAnalyticsCache } from "../services/analytics.service";
import { getRedisClient } from "../config/redis";

export const createInterview = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {
      title,
      role,
      interviewType,
      difficulty,
      experienceLevel,
      totalQuestions,
    } = req.body;

    if(!title || !role || !interviewType || !difficulty) {
      throw new AppError(400, "Missing required fields.", "MISSING_REQUIRED_FIELDS");
    }

    const interview = await InterviewModel.create({
      userId: req.user.id,
      title,
      role,
      interviewType,
      difficulty,
      experienceLevel,
      totalQuestions,
      status: "Pending",
    });

    return res.status(201).json({
      success: true,
      message: "Interview created successfully.",
      data: {
        interview,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getAllInterviews = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const interviews = await InterviewModel.find({
      userId: req.user.id,
    }).sort({createdAt: -1,});

    return res.status(200).json({
      success: true,
      message: "Interviews fetched successfully.",
      data: {
        interviews,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getInterview = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const interview = await InterviewModel.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!interview) {
      throw new AppError(404, "Interview not found.", "INTERVIEW_NOT_FOUND");
    }

    return res.status(200).json({
      success: true,
      message: "Interview fetched successfully.",
      data: {
        interview,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteInterview = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await QuestionModel.deleteMany({
        interviewId: req.params.id,
    });
    const interview = await InterviewModel.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!interview) {
      throw new AppError(404, "Interview not found.", "INTERVIEW_NOT_FOUND");
    }

    await invalidateDashboardAnalyticsCache(req.user.id);

    return res.status(200).json({
      success: true,
      message: "Interview deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};

export const generateQuestions = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id: userId } = req.user;
    const { interviewId } = req.params;

    const interview = await InterviewModel.findOne({
      _id: interviewId,
      userId,
    });

    if (!interview) {
      throw new AppError(404, "Interview not found", "INTERVIEW_NOT_FOUND");
    }
    const existingQuestions = await QuestionModel.countDocuments({
      interviewId,
    });
    
    if (existingQuestions > 0) {
      throw new AppError(400, "Questions already generated", "QUESTIONS_ALREADY_GENERATED");
    }
    
    const generatedQuestions = await generateInterviewQuestions({
      role: interview.role,
      interviewType: interview.interviewType,
      difficulty: interview.difficulty,
      experienceLevel: interview.experienceLevel,
      totalQuestions: interview.totalQuestions,
    });
    
    const questions = await QuestionModel.insertMany(
      generatedQuestions.map((q, idx) => ({
          interviewId,
          order : idx + 1,
          ...q,
      }))
    );

    interview.status = "In Progress";
    await interview.save();
    return res.status(201).json({
      success: true,
      message: "Questions generated successfully",
      data:{
          interviewId,
          totalQuestions: questions.length,
          questions,
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getInterviewQuestions = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { interviewId } = req.params;

    const questions = await QuestionModel.find({
      interviewId,
    }).sort({
      createdAt: 1,
    });

    return res.status(200).json({
      success: true,
      message: "Questions fetched successfully",
      data: {
        questions,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const completeInterview = async (req: Request, res: Response, next : NextFunction) => {
  try {
    const { interviewId } = req.params;
    const interview = await InterviewModel.findOne({
      _id: interviewId,
      userId: req.user.id,
    });
    if(!interview) {
      throw new AppError(
        404,
        "interview not found",
        "INTERVIEW_NOT_FOUND" 
      )
    }
    
    const questions = await QuestionModel.find({
      interviewId,
    }).sort({ order : 1 });

    // check all questions are answered
    const unansweredQuestions = questions.filter(q => !q.isAnswered && !q.skipped);
    if(unansweredQuestions.length > 0) {
      throw  new AppError(
        400,
        "All questions must be answered or skipped before completing the interview",
        "ALL_QUESTIONS_MUST_BE_ANSWERED"
      )
    }
    const evaluation = await evaluateCompletedInterview({
        role: interview.role,
        interviewType: interview.interviewType,
        difficulty: interview.difficulty,
        questions: questions.map((q) => ({
            question: q.question,
            answer: q.userAnswer,
            topic: q.topic,
            category: q.category,
            difficulty: q.difficulty,
        })),
    });
    for (const questionEvaluation of evaluation.questionEvaluations) {
        const question = questions[questionEvaluation.questionIndex - 1];
        if (!question) continue;

        question.evaluation = {
            overallScore: questionEvaluation.overallScore,
            technicalScore: questionEvaluation.technicalScore,
            correctnessScore: questionEvaluation.correctnessScore,
            strengths: questionEvaluation.strengths,
            weaknesses: questionEvaluation.weaknesses,
            improvements: questionEvaluation.improvements,
            feedback: questionEvaluation.feedback,
            expectedAnswer: questionEvaluation.expectedAnswer,
        };

        question.evaluatedAt = new Date();
        await question.save();
    }
    
    if (!evaluation?.overallSummary) {
      throw new AppError (
        500,
        "AI failed to generate interview summary.",
        "AI_FAILED_TO_GENERATE"
      )
    }

    const summary = evaluation.overallSummary;
    
    const categoryScores = calculateCategoryScores(questions);

    interview.categoryScores = new Map(
      Object.entries(categoryScores)
    );
    
    interview.status = "Completed";
    interview.completedAt = new Date();
    
    const clamp = (score: number) => Math.max(0, Math.min(100, score));
    interview.overallScore = clamp(summary.overallScore);
    interview.technicalScore = clamp(summary.technicalScore);
    interview.communicationScore = clamp(summary.communicationScore);
    interview.problemSolvingScore = clamp(summary.problemSolvingScore);

    interview.summary = summary.summary;
    interview.strengths = summary.strengths;
    interview.weaknesses = summary.weaknesses;
    interview.recommendations = summary.recommendations;

    if (interview.startedAt) {
        interview.duration = Math.floor(
            (Date.now() - interview.startedAt.getTime()) / 60000
        );
    }
    interview.completedQuestions = questions.filter(q => q.isAnswered).length;

    const ratingChange = getRatingChange(interview.overallScore);
    await UserModel.findByIdAndUpdate(req.user.id, {
      $inc: {
        rating: ratingChange,
      },
    });
    await getRedisClient().del(`user:${req.user.id}`);

    await interview.save();
    await invalidateDashboardAnalyticsCache(req.user.id);

    return res.status(200).json({
      success: true,
      message: "Interview completed successfully",
      data: {
        interview,
      },
    });

  } catch (error) {
    next(error)
  }
};

export const getInterviewFeedback = async (req : Request, res : Response, next : NextFunction) => {
    try {
      const { interviewId } = req.params;
      const interview = await InterviewModel.findOne({interviewId});

      if(!interview) {
        throw new AppError(
          404,
          "interview not found",
          "INTERVIEW_NOT_FOUND" 
        )
      }

      return res.status(200).json({
        success : true,
        message : "succefully fetch",
        interview
      })

    } catch (error) {
      next(error)
    }
};