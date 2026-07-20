import { useMemo } from 'react';
import { useInterviews } from './useInterviews';
import type { AnalyticsData } from '@/types';
import { useAuth } from '@/context/AuthContext';

const fallback: AnalyticsData = {
  summary: {
    averageScore: 0,
    interviewCount: 0,
    successRate: 0,
    completionRate: 0,
    activeStreak: 0,
    totalQuestionsAnswered: 0,
  },
  monthlyProgress: [],
  categoryPerformance: [],
  skillRadar: [],
  scoreDistribution: [],
  recentTrends: [],
};

export function useAnalytics() {
  const interviewsQuery = useInterviews();
  const { user } = useAuth();

  const data = useMemo<AnalyticsData>(() => {
    const interviews = interviewsQuery.data ?? [];

    if (!interviews.length) {
      return fallback;
    }

    const completedInterviews = interviews.filter((interview) => interview.status === 'Completed');
    const totalScore = interviews.reduce((sum, interview) => sum + (interview.overallScore ?? 0), 0);
    const totalQuestionsAnswered = interviews.reduce((sum, interview) => sum + (interview.completedQuestions ?? 0), 0);
    const averageScore = Math.round(totalScore / interviews.length) || 0;
    const successRate = completedInterviews.length ? Math.round((completedInterviews.length / interviews.length) * 100) : 0;
    const completionRate = interviews.length ? Math.round((completedInterviews.length / interviews.length) * 100) : 0;

    const monthlyProgress = interviews
      .slice(0, 6)
      .reverse()
      .map((interview, index) => ({
        month: new Intl.DateTimeFormat('en', { month: 'short' }).format(new Date(interview.createdAt ?? Date.now())),
        score: interview.overallScore ?? 0,
        interviews: index + 1,
      }));

    const categoryPerformance = Array.from(
      interviews.reduce((accumulator, interview) => {
        Object.entries(interview.categoryScores ?? {}).forEach(([category, score]) => {
          const entry = accumulator.get(category) ?? { total: 0, count: 0 };
          entry.total += score;
          entry.count += 1;
          accumulator.set(category, entry);
        });
        return accumulator;
      }, new Map<string, { total: number; count: number }>())
    ).map(([category, entry]) => ({
      category,
      score: Math.round(entry.total / entry.count),
    }));

    const skillRadar = [
      { subject: 'Communication', score: Math.min(100, Math.max(0, Math.round((averageScore + successRate) / 2))) },
      { subject: 'Problem Solving', score: Math.min(100, Math.max(0, Math.round(averageScore * 0.95))) },
      { subject: 'Consistency', score: Math.min(100, Math.max(0, completionRate)) },
      { subject: 'Confidence', score: Math.min(100, Math.max(0, Math.round((averageScore + successRate) / 2))) },
    ];

    const scoreDistribution = [
      { name: '80-100', value: interviews.filter((interview) => (interview.overallScore ?? 0) >= 80).length },
      { name: '60-79', value: interviews.filter((interview) => {
        const score = interview.overallScore ?? 0;
        return score >= 60 && score < 80;
      }).length },
      { name: 'Below 60', value: interviews.filter((interview) => (interview.overallScore ?? 0) < 60).length },
    ];

    return {
      summary: {
        averageScore,
        interviewCount: interviews.length,
        successRate,
        completionRate,
        activeStreak: user?.streak ?? 0,
        totalQuestionsAnswered,
      },
      monthlyProgress,
      categoryPerformance,
      skillRadar,
      scoreDistribution,
      recentTrends: interviews.slice(0, 5).map((interview) => ({
        label: interview.title,
        value: interview.overallScore ?? 0,
      })),
    };
  }, [interviewsQuery.data, user?.streak]);

  return {
    ...interviewsQuery,
    data,
  };
}