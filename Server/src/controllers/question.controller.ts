import { type NextFunction, type Request, type Response } from "express";
import { QuestionModel } from "../models/question.model";
import { AppError } from "../utils/appError";

export const getQuestion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const question = await QuestionModel.findById(
      req.params.questionId
    );

    if (!question) {
      throw new AppError(404, "Question not found", "QUESTION_NOT_FOUND");
    }

    return res.status(200).json({
      success: true,
      message: "Question fetched successfully",
      data: {
        question,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteQuestion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const question = await QuestionModel.findByIdAndDelete(
      req.params.questionId
    );

    if (!question) {
      throw new AppError(404, "Question not found", "QUESTION_NOT_FOUND");
    }

    return res.status(200).json({
      success: true,
      message: "Question deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const submitAnswer = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { answer } = req.body;

    const question = await QuestionModel.findById(
      req.params.questionId
    );
    if (!question) {
      throw new AppError(404, "Question not found", "QUESTION_NOT_FOUND");
    }
    
    question.userAnswer = answer;
    question.isAnswered = true;
    await question.save();
    
    return res.status(200).json({
      success: true,
      message: "Answer submitted successfully",
      data: {
        question,
      },
    });
  } catch (error) {
    next(error);
  }
};