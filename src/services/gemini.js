import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  import.meta.env.VITE_GEMINI_API_KEY
);

export async function analyzeScam(text) {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash"
  });

  const result = await model.generateContent(`
You are a cybersecurity expert.

Analyze this message and tell if it is a scam.

Message:
${text}

Give:
1. Risk Level
2. Risk Score (0-100)
3. Reasons
4. Recommendations
`);

  return result.response.text();
}