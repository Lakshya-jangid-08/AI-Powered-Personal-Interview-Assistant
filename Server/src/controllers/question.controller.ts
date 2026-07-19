import { type Request, type Response } from "express";
import { QuestionModel } from "../models/question.model";

export const getQuestion = async (req: Request, res: Response) => {
  try {
    const question = await QuestionModel.findById(
      req.params.questionId
    );

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Question fetched successfully",
      data: {
        question,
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

export const deleteQuestion = async (req: Request, res: Response) => {
  try {
    const question = await QuestionModel.findByIdAndDelete(
      req.params.questionId
    );

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Question deleted successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const submitAnswer = async (req: Request, res: Response) => {
  try {
    const { answer } = req.body;

    const question = await QuestionModel.findById(
      req.params.questionId
    );
    console.log(" question:", question?._id, "Answer:", answer);
    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }
    
    question.userAnswer = answer;
    question.isAnswered = true;
    await question.save();
    console.log("answer has been submitted for question:", question._id);
    
    return res.status(200).json({
      success: true,
      message: "Answer submitted successfully",
      data: {
        question,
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