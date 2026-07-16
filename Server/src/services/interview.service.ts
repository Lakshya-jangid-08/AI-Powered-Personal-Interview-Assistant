import { IQuestion } from "../models/question.model";

export const calculateInterviewStats = (questions: IQuestion[]) => {
    const stats = {
        overallScore: 0,
        technicalScore: 0,
        correctnessScore: 0,
        totalQuestions: questions.length,
        categoryScores: {} as Record<string, number>,
    };

    const categoryCount: Record<string, number> = {};

    for (const question of questions) {
        stats.overallScore += question.evaluation.overallScore;
        stats.technicalScore += question.evaluation.technicalScore;
        stats.correctnessScore += question.evaluation.correctnessScore;

        if (!stats.categoryScores[question.category]) {
            stats.categoryScores[question.category] = 0;
            categoryCount[question.category] = 0;
        }

        stats.categoryScores[question.category] += question.evaluation.overallScore;
        categoryCount[question.category]++;
    }

    stats.overallScore /= questions.length;
    stats.technicalScore /= questions.length;
    stats.correctnessScore /= questions.length;
    
    for (const category in stats.categoryScores) {
        stats.categoryScores[category] /= categoryCount[category];
    }

    return stats;
};