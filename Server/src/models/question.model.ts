import { Schema, model, Types } from "mongoose";

export interface IQuestion {
  interviewId: Types.ObjectId;
  category: string; // DSA, Core, Aptitude, HR, Communication
  topic: string; // Graph, DBMS, OS, Arrays...
  difficulty: "Easy" | "Medium" | "Hard";
  question: string;
  expectedAnswer: string;
  userAnswer: string;
  score: number; // 0 - 100
  aiFeedback: string;
  strengths: string[];
  improvements: string[];
  timeTaken: number; // seconds
  skipped: boolean;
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

    expectedAnswer: {
      type: String,
      default: "",
    },

    userAnswer: {
      type: String,
      default: "",
    },

    score: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    aiFeedback: {
      type: String,
      default: "",
    },

    strengths: {
      type: [String],
      default: [],
    },

    improvements: {
      type: [String],
      default: [],
    },

    timeTaken: {
      type: Number,
      default: 0,
    },

    skipped: {
      type: Boolean,
      default: false,
    },
  }, {timestamps: true}
);

export const QuestionModel = model<IQuestion>("Question", questionSchema);