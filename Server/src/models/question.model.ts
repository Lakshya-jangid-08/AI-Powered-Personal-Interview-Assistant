import { Schema, model, Types } from "mongoose";

export interface IEvaluation {
  overallScore: number;
  technicalScore: number;
  correctnessScore: number;
  strengths: string[];
  weaknesses: string[];
  improvements: string[];
  feedback: string;
  expectedAnswer: string;
}

export interface IQuestion {
  interviewId: Types.ObjectId;
  order: number;
  category: string;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  question: string;
  userAnswer: string;
  evaluation: IEvaluation;
  timeTaken: number;
  skipped: boolean;
  isAnswered: boolean;
  answeredAt?: Date;
  evaluatedAt?: Date;
  evaluationModel: string;
}

const evaluationSchema = new Schema<IEvaluation>({
    overallScore: {
      type: Number,
      default: 0,
    },
    technicalScore: {
      type: Number,
      default: 0,
    },
    correctnessScore: {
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
    improvements: {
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
    }
    },{_id: false,}
);

const questionSchema = new Schema<IQuestion>({
    interviewId: {
      type: Schema.Types.ObjectId,
      ref: "Interview",
      required: true,
      index: true,
    },
    order: {
      type: Number,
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
      trim: true,
    },
    userAnswer: {
      type: String,
      default: "",
      trim: true,
    },
    evaluation: {
      type: evaluationSchema,
      default: () => ({}),
    },
    timeTaken: {
      type: Number,
      default: 0,
      min: 0,
    },
    skipped: {
      type: Boolean,
      default: false,
    },
    isAnswered: {
      type: Boolean,
      default: false,
    },
    answeredAt: {
      type: Date,
    },
    evaluatedAt: {
      type: Date,
    },
    evaluationModel: {
      type: String,
      default: "llama-3.3-70b-versatile",
    }},{timestamps: true,}
);

questionSchema.index({
  interviewId: 1,
  order: 1,
});

questionSchema.index({
  interviewId: 1,
  topic: 1,
});

export const QuestionModel = model<IQuestion>("Question",questionSchema);