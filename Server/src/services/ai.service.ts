import { groq } from "../config/groq";
import { z } from "zod";
import { generateQuestionsPrompt } from "../prompts/questions/generateQuestion.prompt";
import { evaluateAnswerPrompt } from "../prompts/questions/evaluateAnswer.prompt";
import { evaluateInterviewPrompt } from "../prompts/interviews/evaluateInterview.prompt";
import { parseJson } from "../utils/parseJson";
const MODEL = "llama-3.3-70b-versatile";

export const testGroq = async () => {
  const response = await groq.chat.completions.create({
    model: MODEL,

    messages: [
      {
        role: "user",
        content: "Say Hello",
      },
    ],
  });

  return response.choices[0].message.content;
};

const QuestionSchema = z.object({
  category: z.string(),
  topic: z.string(),
  difficulty: z.enum(["Easy", "Medium", "Hard"]),
  question: z.string(),
});
const QuestionsSchema = z.array(QuestionSchema);

interface GenerateQuestionProps {
  role: string;
  interviewType: string;
  difficulty: "Easy" | "Medium" | "Hard";
  experienceLevel: string;
  totalQuestions: number;
}

export const generateInterviewQuestions = async ({
  role,
  interviewType,
  difficulty,
  experienceLevel,
  totalQuestions,
}: GenerateQuestionProps) => {
  const prompt = generateQuestionsPrompt({
    role, 
    interviewType, 
    difficulty, 
    experienceLevel, 
    totalQuestions
  })

  const response = await groq.chat.completions.create({
    model: MODEL,
    temperature: 0.7,

    messages: [{
        role: "system",
        content: "You are a senior software engineer conducting technical interviews.",
      },{
        role: "user",
        content: prompt,
    }],
  });

  const content = response.choices[0].message.content;
  return parseJson(content, QuestionsSchema);
};

const EvaluationSchema = z.object({
  technicalScore: z.number().min(0).max(100),
  correctnessScore: z.number().min(0).max(100),
  overallScore: z.number().min(0).max(100),
  strengths: z.array(z.string()),
  weaknesses: z.array(z.string()),
  improvements: z.array(z.string()),
  summary: z.string(),
  expectedAnswer: z.string(),
});

interface EvaluateAnswerProps {
  question: string;
  candidateAnswer: string;
  topic: string;
  difficulty: string;
}

export const evaluateAnswer = async ({
    question,
    candidateAnswer,
    topic,
    difficulty,
}: EvaluateAnswerProps) => {

  const prompt = evaluateAnswerPrompt({question, candidateAnswer, topic, difficulty})

  const response = await groq.chat.completions.create({
    model: MODEL,
    temperature: 0.2,
    
    messages: [
      {
        role: "system",
        content:
          "You are an experienced Software Engineering interviewer.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  const content = response.choices[0].message.content;
  return parseJson(content, EvaluationSchema);
};

const QuestionEvaluationSchema = z.object({
  questionIndex: z.number(),

  technicalScore: z.number().min(0).max(100),
  correctnessScore: z.number().min(0).max(100),
  overallScore: z.number().min(0).max(100),

  strengths: z.array(z.string()),
  weaknesses: z.array(z.string()),
  improvements: z.array(z.string()),

  feedback: z.string(),
  expectedAnswer: z.string(),
});

const InterviewEvaluationSchema = z.object({
  questionEvaluations: z.array(QuestionEvaluationSchema),
  overallSummary: z.object({
    overallScore: z.number(),
    technicalScore: z.number(),
    communicationScore: z.number(),
    problemSolvingScore: z.number(),
    strengths: z.array(z.string()),
    weaknesses: z.array(z.string()),
    recommendations: z.array(z.string()),
    summary: z.string(),
  }),
});

interface EvaluateCompletedInterviewProps {
  role: string;
  interviewType: string;
  difficulty: string;

  questions: {
    question: string;
    answer: string;
    topic: string;
    category: string;
    difficulty: string;
  }[];
}

export const evaluateCompletedInterview = async ({
  role,
  interviewType,
  difficulty,
  questions,
}: EvaluateCompletedInterviewProps) => {
  const prompt = evaluateInterviewPrompt({role, interviewType, difficulty, questions});

  const response = await groq.chat.completions.create({
    model: MODEL,
    temperature: 0.2,
    messages: [
      {
        role: "system",
        content:
          "You are an experienced Engineering Manager conducting a final interview assessment.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  const content = response.choices[0].message.content;

  console.log("========== RAW AI RESPONSE ==========");
  console.log(content);
  console.log("====================================");

  return parseJson(content, InterviewEvaluationSchema);
};