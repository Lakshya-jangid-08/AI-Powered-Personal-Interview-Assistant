import { Request, Response } from "express";
import { InterviewModel } from "../models/interview.model";
import { QuestionModel } from "../models/question.model";
import { evaluateCompletedInterview, generateInterviewQuestions } from "../services/ai.service";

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
    console.log("1");
    const existingQuestions = await QuestionModel.countDocuments({
      interviewId,
    });
    
    if (existingQuestions > 0) {
      return res.status(400).json({
        success: false,
        message: "Questions already generated",
      });
    }
    
    console.log("2");
    const generatedQuestions = await generateInterviewQuestions({
      role: interview.role,
      interviewType: interview.interviewType,
      difficulty: interview.difficulty,
      experienceLevel: interview.experienceLevel,
      totalQuestions: interview.totalQuestions,
    });
    
    console.log("3");
    const questions = await QuestionModel.insertMany(
      generatedQuestions.map((q, idx) => ({
          interviewId,
          order : idx + 1,
          ...q,
      }))
    );

    interview.status = "In Progress";
    await interview.save();
    console.log("2");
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

export const completeInterview = async (req: Request, res: Response) => {
  try {
    const { interviewId } = req.params;
    console.log("Completing interview with ID:", interviewId);
    const interview = await InterviewModel.findOne({
      _id: interviewId,
      userId: req.user.id,
    });
    if(!interview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found",
      });
    }
    
    const questions = await QuestionModel.find({
      interviewId,
    }).sort({ order : 1 });

    // check all questions are answered
    const unansweredQuestions = questions.filter(q => !q.isAnswered && !q.skipped);
    if(unansweredQuestions.length > 0) {
      return res.status(400).json({
        success: false,
        message: "All questions must be answered or skipped before completing the interview",
      });
    }
    console.log("question sends for evaluation to our  AI");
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
    console.log("Evaluation received from AI:", evaluation);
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
      return res.status(500).json({
        success: false,
        message: "AI failed to generate interview summary.",
      });
    }

    const summary = evaluation.overallSummary;
    
    const categoryMap: Record<
        string,
        { total: number; count: number }
    > = {};

    for (const question of questions) {
        if (!question.evaluation) continue;

        if (!categoryMap[question.category]) {
            categoryMap[question.category] = {
                total: 0,
                count: 0,
            };
        }

        categoryMap[question.category].total +=
            question.evaluation.overallScore;

        categoryMap[question.category].count++;
    }

    const categoryScores: Record<string, number> = {};

    for (const category in categoryMap) {
        categoryScores[category] = Math.round(
            categoryMap[category].total /
                categoryMap[category].count
        );
    }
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
    console.log("Interview evaluation completed. Saving interview data.");
    await interview.save();

    return res.status(200).json({
      success: true,
      message: "Interview completed successfully",
      data: {
        interview,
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

export const getInterviewFeedback = async (req : Request, res : Response) => {
    try {
      const { interviewId } = req.params;
      const interview = await InterviewModel.findOne({interviewId});

      if(!interview) {
        return res.status(404).json({
          success : false,
          message : "Doesnot find interview"
        });
      }

      console.log("");
      console.log(interview);

      return res.send(200).json({
        success : true,
        message : "succefully fetch",
        interview
      })

    } catch (err) {
      console.log(err);
      return res.send(500).json({
        success : false,
        message : "Internal server error"
      })
    }
};