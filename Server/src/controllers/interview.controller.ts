import { Request, Response } from "express";
import { InterviewModel } from "../models/interview.model";
import { QuestionModel } from "../models/question.model";

export const createInterview = async (req: Request, res: Response) => {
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
      return res.status(400).json({
        success: false,
        message: "Missing required fields.",
      });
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
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

export const getAllInterviews = async (req: Request, res: Response) => {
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
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

export const getInterview = async (req: Request, res: Response) => {
  try {
    const interview = await InterviewModel.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Interview fetched successfully.",
      data: {
        interview,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

export const deleteInterview = async (req: Request, res: Response) => {
  try {
    await QuestionModel.deleteMany({
        interviewId: req.params.id,
    });
    const interview = await InterviewModel.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Interview deleted successfully.",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

export const generateQuestions = async (req: Request, res: Response) => {
  try {
    const { id: userId } = req.user;
    const { interviewId } = req.params;

    const interview = await InterviewModel.findOne({
      _id: interviewId,
      userId,
    });

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found",
      });
    }

    const existingQuestions = await QuestionModel.countDocuments({
      interviewId,
    });

    if (existingQuestions > 0) {
      return res.status(400).json({
        success: false,
        message: "Questions already generated",
      });
    }

    const dummyQuestions = [
      {
        interviewId,
        category: "DSA",
        topic: "Array",
        difficulty: "Easy",
        question: "What is Kadane's Algorithm?",
      },
      {
        interviewId,
        category: "Core",
        topic: "DBMS",
        difficulty: "Medium",
        question: "Explain Normalization.",
      },
      {
        interviewId,
        category: "Core",
        topic: "OS",
        difficulty: "Medium",
        question: "What is a Deadlock?",
      },
    ];

    const questions = await QuestionModel.insertMany(dummyQuestions);

    interview.status = "In Progress";
    await interview.save();

    return res.status(201).json({
      success: true,
      message: "Questions generated successfully",
      data: {
        questions,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getInterviewQuestions = async (req: Request, res: Response) => {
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
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};