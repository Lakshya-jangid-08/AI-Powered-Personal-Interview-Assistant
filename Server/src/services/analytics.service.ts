import { getRedisClient } from "../config/redis";
import { InterviewModel } from "../models/interview.model";
import { UserModel } from "../models/user.model";
import { AppError } from "../utils/appError";

const calculateSummary = (interviews: any[], user: any ) => {
    const completed = interviews.filter(
        interview => interview.status === "Completed"
    );

    const totalScore = interviews.reduce(
        (sum, interview) => sum + interview.overallScore, 0
    );

    const totalQuestionsAnswered = interviews.reduce(
        (sum, interview) => sum + interview.completedQuestions, 0
    );

    const highestScore = interviews.length > 0 
            ? Math.max(...interviews.map(i => i.overallScore))
            : 0;

    return {
        averageScore: interviews.length > 0
                ? Math.round(totalScore / interviews.length)
                : 0,
        highestScore,
        
        interviewCount: interviews.length,

        completedInterviews: completed.length,
        
        successRate:
            interviews.length
                ? Math.round(
                    (completed.length / interviews.length) * 100
                )
                : 0,

        completionRate:
            interviews.length
                ? Math.round(
                    (completed.length / interviews.length) * 100
                )
                : 0,

        activeStreak: user.streak,
        rating: user.rating,
        totalQuestionsAnswered
    };
};

const calculateMonthlyProgress = (interviews: any[]) => {
    return interviews.sort(
            (a, b) =>
                new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        )
        .slice(-6)
        .map((interview, index) => ({
            month: new Intl.DateTimeFormat("en", {
                month: "short",
            }).format(interview.createdAt),
            score: interview.overallScore,
            interviews: index + 1,
        }));
};

const calculateCategoryPerformance = (interviews: any[]) => {
  const categoryMap = new Map<
    string,
    { total: number; count: number }
  >();

  interviews.forEach((interview) => {
    const scores = interview.categoryScores || {};

    Object.entries(scores).forEach(([category, score]) => {
      const current = categoryMap.get(category) ?? {
        total: 0,
        count: 0,
      };

      current.total += Number(score);
      current.count++;

      categoryMap.set(category, current);
    });
  });

  return Array.from(categoryMap.entries()).map(
    ([category, value]) => ({
      category,
      score: Math.round(value.total / value.count),
    })
  );
};

const calculateSkillRadar = ( interviews: any[] ) => {
    if (!interviews.length)
        return [];

    const avg = ( key: string ) =>
        Math.round(
            interviews.reduce( (sum, interview) => sum + interview[key], 0 ) / interviews.length
        );

    return [ {
            subject: "Technical",
            score: avg("technicalScore")
        }, {
            subject: "Communication",
            score: avg("communicationScore")
        }, {
            subject: "Problem Solving",
            score: avg("problemSolvingScore")
        }, {
            subject: "Overall",
            score: avg("overallScore")
    }];
};

const calculateScoreDistribution = (interviews: any[] ) => {

    return [{
            name: "80-100",
            value: interviews.filter(
                interview =>
                    interview.overallScore >= 80
            ).length
        }, {
            name: "60-79",
            value: interviews.filter(
                interview =>
                    interview.overallScore >= 60 &&
                    interview.overallScore < 80
            ).length
        }, {
            name: "Below 60",
            value: interviews.filter(
                interview =>
                    interview.overallScore < 60
            ).length
    }];
};

const calculateRecentTrends = (interviews: any[]) => {
    return interviews.sort(
            (a, b) =>
                b.createdAt.getTime() -
                a.createdAt.getTime()
        )
        .slice(0, 5)
        .map(interview => ({
            label: interview.title,
            value: interview.overallScore
        }));

};

export const invalidateDashboardAnalyticsCache = async (userId: string) => {
    const redis = getRedisClient();
    await redis.del(`analytics:${userId}`);
};

export const getDashboardAnalyticsService = async (userId: string) => {

    const redis = getRedisClient();
    const cacheKey = `analytics:${userId}`;
    const cachedData = await redis.get(cacheKey);

    if (cachedData) {
        return JSON.parse(cachedData);
    }

    const [user, interviews] = await Promise.all([
        UserModel.findById(userId),
        InterviewModel.find({
            userId,
            status: "Completed"
        }).lean()
    ]);

    if (!user)
        throw new AppError(404, "User not found", "USER_NOT_FOUND");

    const analytics = {
        summary:
            calculateSummary(
                interviews,
                user
            ),
        monthlyProgress:
            calculateMonthlyProgress(
                interviews
            ),
        categoryPerformance:
            calculateCategoryPerformance(
                interviews
            ),
        skillRadar:
            calculateSkillRadar(
                interviews
            ),
        scoreDistribution:
            calculateScoreDistribution(
                interviews
            ),
        recentTrends:
            calculateRecentTrends(
                interviews
            )

    };

    // Cache the analytics data for 15 minutes
    await redis.setEx(cacheKey, 60 * 15, JSON.stringify(analytics)); 

    return analytics;
};