import { groq } from "../config/groq";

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