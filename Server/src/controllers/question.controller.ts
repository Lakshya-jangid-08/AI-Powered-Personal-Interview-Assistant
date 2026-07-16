import { type Request, type Response } from "express";
import { QuestionModel } from "../models/question.model";
import { evaluateAnswer } from "../services/ai.service";
import { calculateRatingChange, updateSkill } from "../services/skill.service";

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

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    const evaluation = await evaluateAnswer({
        question: question.question,
        candidateAnswer: answer,
        topic: question.topic,
        difficulty: question.difficulty,
    });

    
    question.userAnswer = answer;
    question.evaluation = evaluation;
    question.isAnswered = true;
    question.evaluatedAt = new Date();
    
    await question.save();

    await updateSkill({
        userId: req.user.id,
        category: question.category.toLowerCase() as
            | "dsa"
            | "core"
            | "aptitude"
            | "communication",
        topic: question.topic,
        overallScore: evaluation.overallScore,
        difficulty: question.difficulty,
    });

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