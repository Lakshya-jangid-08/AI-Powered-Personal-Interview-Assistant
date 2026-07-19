interface IEvaluateAnswerPromptProps {
  question: string;
  candidateAnswer: string;
  topic: string;
  difficulty: string;
}

export const evaluateAnswerPrompt = ({
  question,
  candidateAnswer,
  topic,
  difficulty,
}: IEvaluateAnswerPromptProps) => `
    You are a Senior Software Engineering Interviewer.

    Evaluate the candidate's answer for the following interview question.

    =====================================================
    Question Details
    =====================================================

    Topic:
    ${topic}

    Difficulty:
    ${difficulty}

    Question:
    ${question}

    Candidate Answer:
    ${candidateAnswer}

    =====================================================
    Evaluation Criteria
    =====================================================

    Evaluate the answer based on:

    • Technical Accuracy
    • Correctness
    • Clarity
    • Completeness

    =====================================================
    Instructions
    =====================================================

    Provide scores between 0 and 100 for:

    - technicalScore
    - correctnessScore
    - overallScore

    Also provide:

    - strengths (2-4 bullet points)
    - weaknesses (2-4 bullet points)
    - feedback (2-4 concise sentences)
    - expectedAnswer (ideal concise answer)

    =====================================================
    Rules
    =====================================================

    1. Return ONLY valid JSON.
    2. Do NOT use markdown.
    3. Do NOT include explanations outside JSON.
    4. Every score must be between 0 and 100.
    5. Feedback should be constructive.
    6. Expected answer should be concise but technically correct.

    =====================================================
    Expected JSON Format
    =====================================================

    {
    "technicalScore": 0,
    "correctnessScore": 0,
    "overallScore": 0,

    "strengths": [
        ""
    ],

    "weaknesses": [
        ""
    ],

    "feedback": "",

    "expectedAnswer": ""
    }
`