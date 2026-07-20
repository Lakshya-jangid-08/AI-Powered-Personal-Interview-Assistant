type QuestionWithEvaluation = {
  category: string;
  evaluation?: {
    overallScore: number;
  };
};
export const calculateCategoryScores = (questions: QuestionWithEvaluation[] ): Record<string, number> => {
  const categoryMap: Record< string, { total: number; count: number } > = {};

  for (const question of questions) {
    if (!question.evaluation) continue;

    if (!categoryMap[question.category]) {
      categoryMap[question.category] = {
        total: 0,
        count: 0,
      };
    }

    categoryMap[question.category].total +=
      question.evaluation.overallScore;

    categoryMap[question.category].count++;
  }

  const categoryScores: Record<string, number> = {};

  for (const category in categoryMap) {
    categoryScores[category] = Math.round(
      categoryMap[category].total /
        categoryMap[category].count
    );
  }

  return categoryScores;
};