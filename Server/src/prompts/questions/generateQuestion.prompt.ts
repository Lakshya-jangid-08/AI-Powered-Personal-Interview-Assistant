interface IGenerateQuestionPromptProps {
  role: string;
  interviewType: string;
  difficulty: "Easy" | "Medium" | "Hard";
  experienceLevel: string;
  totalQuestions: number;
}

export const generateQuestionsPrompt = ({
  role,
  interviewType,
  difficulty,
  experienceLevel,
  totalQuestions,
}: IGenerateQuestionPromptProps) => `
  You are an expert Software Engineering interviewer.

  Generate exactly ${totalQuestions} interview questions.

  Interview Details

  Role:
  ${role}

  Interview Type:
  ${interviewType}

  Difficulty:
  ${difficulty}

  Experience Level:
  ${experienceLevel}

  Instructions

  1. Generate exactly ${totalQuestions} questions.
  2. Questions should match the selected role.
  3. Maintain the requested difficulty.
  4. Cover important topics.
  5. Avoid duplicate questions.
  6. Questions should be practical and interview-oriented.
  7. Return ONLY valid JSON.
  8. Do NOT use markdown.
  9. Do NOT wrap the response inside \`\`\`.

  Each question must follow this format:

  {
    "category": "",
    "topic": "",
    "difficulty": "",
    "question": ""
  }

  Example

  [
    {
      "category":"DSA",
      "topic":"Graph",
      "difficulty":"Medium",
      "question":"Explain Dijkstra's Algorithm and its time complexity."
    }
  ]
`;