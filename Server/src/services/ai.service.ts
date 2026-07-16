import { groq } from "../config/groq";
import { z } from "zod";

export const testGroq = async () => {
  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",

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
  const prompt = `
    You are an expert technical interviewer.

    Generate exactly ${totalQuestions} interview questions.

    Role:
    ${role}

    Interview Type:
    ${interviewType}

    Difficulty:
    ${difficulty}

    Experience:
    ${experienceLevel}

    Rules:

    1. Return ONLY valid JSON.
    2. Do NOT use markdown.
    3. Do NOT wrap inside \`\`\`.
    4. Every object must have:

    {
      "category": "",
      "topic": "",
      "difficulty": "",
      "question": ""
    }

    Example:

    [
      {
        "category":"DSA",
        "topic":"Graph",
        "difficulty":"Medium",
        "question":"Explain Dijkstra Algorithm."
      }
    ]
    `;

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    temperature: 0.7,

    messages: [{
        role: "system",
        content:
          "You are a senior software engineer conducting technical interviews.",
      },{
        role: "user",
        content: prompt,
    }],
  });

  const content = response.choices[0].message.content;

  if (!content) {
    throw new Error("No response received from AI.");
  }

  let parsed;

  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error("AI returned invalid JSON.");
  }

  return QuestionsSchema.parse(parsed);
};

const EvaluationSchema = z.object({
  technicalScore: z.number().min(0).max(100),
  correctnessScore: z.number().min(0).max(100),
  clarityScore: z.number().min(0).max(100),
  completenessScore: z.number().min(0).max(100),
  overallScore: z.number().min(0).max(100),
  strengths: z.array(z.string()),
  weaknesses: z.array(z.string()),
  improvements: z.array(z.string()),
  feedback: z.string(),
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

  const prompt = `
    You are a Senior Technical Interviewer.

    Evaluate the candidate's answer.

    Topic:
    ${topic}

    Difficulty:
    ${difficulty}

    Question:
    ${question}

    Candidate Answer:
    ${candidateAnswer}

    Evaluation Criteria

    1. Technical Accuracy
    2. Correctness
    3. Clarity
    4. Completeness

    Return ONLY valid JSON.

    {
      "technicalScore":0,
      "correctnessScore":0,
      "clarityScore":0,
      "completenessScore":0,
      "overallScore":0,

      "strengths":[
          ""
      ],

      "weaknesses":[
          ""
      ],

      "improvements":[
          ""
      ],

      "feedback":"",

      "expectedAnswer":""
    }

    Rules:

    - Score between 0 and 100.
    - Give 2-4 strengths.
    - Give 2-4 weaknesses.
    - Give 2-4 improvements.
    - Feedback should be 2-4 sentences.
    - Expected answer should be concise.
    - Return JSON ONLY.
    `;

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",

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

  if (!content) {
    throw new Error("No response from AI.");
  }

  let parsed;

  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error("AI returned invalid JSON.");
  }

  return EvaluationSchema.parse(parsed);
};

interface InterviewSummaryProps {
    stats:any;
    questions:any[];
}

export const generateInterviewSummary = async ({
    stats,
    questions,
}: InterviewSummaryProps) => {

    const prompt = `
      You are a Senior Engineering Manager.

      Interview Statistics

      ${JSON.stringify(stats)}

      Questions

      ${JSON.stringify(questions)}

      Generate

      1. Overall Summary
      2. Strengths
      3. Weaknesses
      4. Learning Roadmap
      5. Next Interview Recommendation

      Return ONLY JSON.

      {
      "summary":"",

      "strengths":[],

      "weaknesses":[],

      "roadmap":[],

      "recommendation":""
      }
      `;

    const response =
        await groq.chat.completions.create({
            model:"llama-3.3-70b-versatile",
            temperature:0.3,
            messages:[{
                    role:"system",
                    content:
                    "You are an expert Interview Coach."
                },{
                    role:"user",
                    content:prompt
                }]
        });

    const content = response.choices[0].message.content;
    if(!content){
        throw new Error("No AI response.");
    }
    return JSON.parse(content);
}