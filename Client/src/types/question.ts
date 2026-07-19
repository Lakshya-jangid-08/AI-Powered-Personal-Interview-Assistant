export interface Question {
  _id: string;
  interviewId: string;
  order: number;
  category: string;
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  userAnswer?: string;
  evaluation?: {
    overallScore: number;
    technicalScore: number;
    correctnessScore: number;
    strengths: string[];
    weaknesses: string[];
    feedback: string;
    expectedAnswer: string;
  };
  timeTaken?: number;
  skipped?: boolean;
  isAnswered?: boolean;
  answeredAt?: string;
  evaluatedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface GenerateQuestionsPayload {
  interviewId: string;
  count?: number;
}
