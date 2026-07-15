import { Schema, model, Types } from "mongoose";

export interface IEvaluation {
    technicalScore: number;
    correctnessScore: number;
    overallScore: number;
    strengths: string[];
    weaknesses: string[];
    feedback: string;
    expectedAnswer: string;
}

export interface IQuestion {
    interviewId: Types.ObjectId;
    category: string;
    topic: string;
    difficulty: "Easy" | "Medium" | "Hard";
    question: string;
    userAnswer: string;
    evaluation: IEvaluation;
    timeTaken: number;
    skipped: boolean;
    isAnswered: boolean;
    aiModel: string;
    evaluatedAt?: Date;
}

const questionSchema = new Schema<IQuestion>({
    interviewId: {
      type: Schema.Types.ObjectId,
      ref: "Interview",
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    topic: {
      type: String,
      required: true,
    },

    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true,
    },

    question: {
      type: String,
      required: true,
    },

    userAnswer: {
      type: String,
      default: "",
    },

    evaluation: {
        technicalScore: {
            type: Number,
            default: 0,
        },

        correctnessScore: {
            type: Number,
            default: 0,
        },

        overallScore: {
            type: Number,
            default: 0,
        },

        strengths: {
            type: [String],
            default: [],
        },

        weaknesses: {
            type: [String],
            default: [],
        },

        feedback: {
            type: String,
            default: "",
        },

        expectedAnswer: {
            type: String,
            default: "",
        },
    },

    timeTaken: { 
      type: Number, 
      default: 0, 
    },

    isAnswered: {
        type: Boolean,
        default: false,
    },

    aiModel: {
        type: String,
        default: "llama-3.3-70b-versatile",
    },

    evaluatedAt: {
        type: Date,
    },
  }, {timestamps: true}
);

export const QuestionModel = model<IQuestion>("Question", questionSchema);