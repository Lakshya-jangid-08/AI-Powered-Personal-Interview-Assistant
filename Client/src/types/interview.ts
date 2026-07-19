import type { Question } from './question';

export type InterviewStatus = 'Pending' | 'In Progress' | 'Completed';
export type InterviewType = 'DSA' | 'Core' | 'HR' | 'Aptitude' | 'Mixed';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type ExperienceLevel = 'Fresher' | '0-1' | '1-3' | '3+';

export interface Interview {
  _id: string;
  title: string;
  role: string;
  interviewType: InterviewType;
  difficulty: Difficulty;
  experienceLevel: ExperienceLevel;
  totalQuestions: number;
  completedQuestions?: number;
  duration: number;
  status: InterviewStatus;
  overallScore?: number;
  technicalScore?: number;
  communicationScore?: number;
  problemSolvingScore?: number;
  summary?: string;
  strengths?: string[];
  weaknesses?: string[];
  recommendations?: string[];
  categoryScores?: Record<string, number>;
  startedAt?: string;
  completedAt?: string;
  createdAt?: string;
  updatedAt?: string;
  questions?: Question[];
}

export interface CreateInterviewPayload {
  title: string;
  role: string;
  interviewType: InterviewType;
  difficulty: Difficulty;
  experienceLevel: ExperienceLevel;
  totalQuestions: number;
  duration: number;
}

export interface Answer {
  _id?: string;
  questionId: string;
  interviewId: string;
  answer: string;
  isDraft?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface FeedbackQuestionItem {
  questionId: string;
  question: string;
  score: number;
  technicalScore: number;
  correctnessScore: number;
  clarityScore: number;
  completenessScore: number;
  feedback: string;
  expectedAnswer: string;
}

export interface Feedback {
  overallScore: number;
  technicalScore: number;
  correctnessScore: number;
  clarityScore: number;
  completenessScore: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  questionWiseFeedback: FeedbackQuestionItem[];
  performanceSummary: string;
}
