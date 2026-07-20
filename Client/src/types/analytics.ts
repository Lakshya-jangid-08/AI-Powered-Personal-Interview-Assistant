export interface AnalyticsSummary {
  averageScore: number;
  highestScore: number;
  interviewCount: number;
  completedInterviews: number;
  successRate: number;
  completionRate: number;
  activeStreak: number;
  rating: number;
  totalQuestionsAnswered: number;
}

export interface MonthlyProgressPoint {
  month: string;
  score: number;
  interviews: number;
}

export interface CategoryPerformance {
  category: string;
  score: number;
}

export interface SkillRadarPoint {
  subject: string;
  score: number;
}

export interface AnalyticsData {
  summary: AnalyticsSummary;
  monthlyProgress: MonthlyProgressPoint[];
  categoryPerformance: CategoryPerformance[];
  skillRadar: SkillRadarPoint[];
  scoreDistribution: Array<{ name: string; value: number }>;
  recentTrends: Array<{ label: string; value: number }>;
}