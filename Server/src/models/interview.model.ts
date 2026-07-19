import { Schema, model, Types } from "mongoose";

export interface IInterview {
  userId: Types.ObjectId;
  title: string;
  role: string;
  interviewType: "DSA" | "Core" | "HR" | "Aptitude" | "Mixed";
  difficulty: "Easy" | "Medium" | "Hard";
  experienceLevel: "Fresher" | "0-1" | "1-3" | "3+";
  totalQuestions: number;
  completedQuestions: number;
  duration: number; // minutes
  overallScore: number;
  categoryScores: Map<string, number>;
  technicalScore: number;
  communicationScore: number;
  problemSolvingScore: number;
  status: "Pending" | "In Progress" | "Completed";
  summary: string;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  startedAt?: Date;
  completedAt?: Date;
}

const interviewSchema = new Schema<IInterview>({
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      required: true,
    },

    interviewType: {
      type: String,
      enum: ["DSA", "Core", "HR", "Aptitude", "Mixed"],
      required: true,
    },

    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true,
    },

    experienceLevel: {
      type: String,
      enum: ["Fresher", "0-1", "1-3", "3+"],
      default: "Fresher",
    },

    totalQuestions: {
      type: Number,
      default: 10,
    },

    completedQuestions: {
      type: Number,
      default: 0,
    },

    duration: {
      type: Number,
      default: 0,
    },

    overallScore: {
      type: Number,
      default: 0,
    },

    categoryScores: {
      type: Map,
      of: Number,
      default: {},
    },

    technicalScore: {
      type: Number,
      default: 0,
    },

    communicationScore: {
      type: Number,
      default: 0,
    },

    problemSolvingScore: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: ["Pending", "In Progress", "Completed"],
      default: "Pending",
    },

    summary: {
      type: String,
      default: "",
    },

    strengths: {
      type: [String],
      default: [],
    },

    weaknesses: {
      type: [String],
      default: [],
    },

    recommendations: {
      type: [String],
      default: [],
    },

    startedAt: Date,

    completedAt: Date,
  },{timestamps: true}
);

export const InterviewModel = model<IInterview>("Interview", interviewSchema);