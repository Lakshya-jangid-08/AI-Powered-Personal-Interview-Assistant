import { SkillModel } from "../models/skills.model";

type Difficulty = "Easy" | "Medium" | "Hard";

interface UpdateSkillProps {
  userId: string;
  category: "dsa" | "core" | "aptitude" | "communication";
  topic: string;
  overallScore: number;
  difficulty: Difficulty;
}

const BASE_RATING = 1000;

export const calculateRatingChange = (
    overallScore: number, 
    difficulty: Difficulty 
): number => {
  let multiplier = 1;

  switch (difficulty) {
    case "Easy":
      multiplier = 0.8;
      break;

    case "Medium":
      multiplier = 1;
      break;

    case "Hard":
      multiplier = 1.2;
      break;
  }

  let change = 0;

  if (overallScore >= 90) change = 25;
  else if (overallScore >= 80) change = 18;
  else if (overallScore >= 70) change = 10;
  else if (overallScore >= 60) change = 4;
  else if (overallScore >= 50) change = -4;
  else if (overallScore >= 40) change = -10;
  else change = -18;

  return Math.round(change * multiplier);
};

export const updateSkill = async ({
  userId,
  category,
  topic,
  overallScore,
  difficulty,
}: UpdateSkillProps) => {

  const skill = await SkillModel.findOne({ userId });
  if (!skill) {
    throw new Error("Skill document not found.");
  }

  const section = skill[category];

  let topicSkill = section.topics.get(topic);

  if (!topicSkill) {
    topicSkill = {
      rating: BASE_RATING,
      interviews: 0,
      averageScore: 0,
      highestScore: 0,
    };

    section.topics.set(topic, topicSkill);
  }

  const ratingChange = calculateRatingChange(
    overallScore,
    difficulty
  );

  topicSkill.rating += ratingChange;

  topicSkill.interviews += 1;

  topicSkill.highestScore = Math.max(
    topicSkill.highestScore,
    overallScore
  );

  topicSkill.averageScore = ( topicSkill.averageScore * (topicSkill.interviews - 1) + overallScore ) / topicSkill.interviews;

  section.topics.set(topic, topicSkill);

  // ---------- Overall Rating ----------

  const topicValues = Array.from(section.topics.values());

  section.overall.rating = Math.round(
    topicValues.reduce(
      (sum, topic) => sum + topic.rating,
      0
    ) / topicValues.length
  );

  section.overall.interviews =
    topicValues.reduce(
      (sum, topic) => sum + topic.interviews,
      0
    );

  section.overall.highestScore =
    Math.max(
      ...topicValues.map((topic) => topic.highestScore)
    );

  section.overall.averageScore =
    topicValues.reduce(
      (sum, topic) => sum + topic.averageScore,
      0
    ) / topicValues.length;

  await skill.save();

  return {
    ratingChange,
    updatedSkill: topicSkill,
  };
};