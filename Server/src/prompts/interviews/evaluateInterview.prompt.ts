interface IEvaluateInterviewPromptProps {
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

export const evaluateInterviewPrompt = ({
  role,
  interviewType,
  difficulty,
  questions,
}: IEvaluateInterviewPromptProps) => `
  You are a Senior Staff Software Engineer and Engineering Manager conducting a final technical interview review.

  Evaluate the candidate's overall interview performance based on all questions and answers. Consider consistency, technical depth, communication, and problem-solving across the entire interview, not each answer in isolation.

  =====================================================
  Interview Information
  =====================================================

  Role:
  ${role}

  Interview Type:
  ${interviewType}

  Difficulty:
  ${difficulty}

  =====================================================
  Questions & Candidate Answers
  =====================================================

  ${JSON.stringify(questions, null, 2)}

  =====================================================
  Evaluation Instructions
  =====================================================

  Evaluate every answer individually.

  For each question assign scores between 0 and 100 for:

  • Technical Accuracy
  • Correctness
  • Overall Score

  Also provide:

  • strengths (2-4 points)
  • weaknesses (2-4 points)
  • improvements (2-4 actionable suggestions)
  • feedback (2-4 sentences)
  • expectedAnswer (concise ideal answer)
  
  Recommendations should contain 3-5 actionable suggestions such as:

    - Practice Graph algorithms
    - Revise Operating Systems
    - Attempt more HR mock interviews
    - Apply for SDE Intern roles

  =====================================================
  Overall Interview Evaluation
  =====================================================

  After evaluating every question, provide an overall assessment.

  Include:

  • overallScore
  • technicalScore
  • communicationScore
  • problemSolvingScore

  Also provide:

  • summary
  • strengths
  • weaknesses
  • roadmap
  • recommendations

  The roadmap should contain practical learning steps that help the candidate improve.

  The recommendations should explain whether the candidate should:

  - Practice fundamentals
  - Focus on problem solving
  - Increase interview difficulty
  - Apply for jobs
  - Continue learning

  =====================================================
  Rules
  =====================================================

  1. Return ONLY valid JSON.
  2. No markdown.
  3. No explanations.
  4. No additional text.
  5. Every score must be between 0 and 100.
  6. Every question must be evaluated.
  7. Keep feedback constructive and actionable.

  =====================================================
  Expected JSON Format
  =====================================================

  {
    "questionEvaluations": [
      {
        "questionIndex": 1,

        "technicalScore": 85,
        "correctnessScore": 80,
        "overallScore": 82,

        "strengths": [
          ""
        ],

        "weaknesses": [
          ""
        ],

        "improvements": [
          ""
        ],

        "feedback": "",

        "expectedAnswer": ""
      }
    ],

    "overallSummary": {

      "overallScore": 84,

      "technicalScore": 82,

      "communicationScore": 88,

      "problemSolvingScore": 79,

      "summary": "",

      "strengths": [
        ""
      ],

      "weaknesses": [
        ""
      ],

      "recommendations": [
        ""
      ],
    }
  }
  `;
