import Groq from "groq-sdk";

const GROQ_API_KEY = process.env.GROQ_API_KEY  || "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";

// console.log(process.env);


if (!GROQ_API_KEY) {
  throw new Error("GROQ_API_KEY is missing");
}

export const groq = new Groq({
  apiKey: GROQ_API_KEY,
});