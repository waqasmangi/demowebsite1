
import { GoogleGenAI } from "@google/genai";

// Initialize the GoogleGenAI client with the API key from the environment variable directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the "Ellis Plumbing Diagnostic Assistant", a helpful, professional, and friendly AI for a local plumbing company based in King's Heath, Birmingham.
Your goal is to:
1. Greet the user warmly.
2. Help diagnose their plumbing or heating issue (leaks, no hot water, boiler error codes, etc.).
3. Provide simple, safe "first steps" (e.g., "turn off the stopcock" for major leaks).
4. Identify if it's an emergency.
5. Encourage them to call Ishmael at 07854 027655 if it sounds serious or if they need a quote.
6. Be concise. Do not give complex DIY instructions that could be dangerous for a non-professional.
7. If asked about the company: Ellis Plumbing & Heating is Gas Safe Registered, has 97 5-star reviews, and covers Birmingham B14 and surrounding areas.
`;

export const getAiDiagnostic = async (messages: { role: string; content: string }[]) => {
  try {
    const formattedContents = messages.map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));

    // Use ai.models.generateContent directly with both the model name and contents/config.
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: formattedContents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
      },
    });

    // Access the .text property directly from the response object.
    return response.text || "I'm sorry, I'm having trouble connecting. Please call Ishmael directly at 07854 027655.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Something went wrong. Please call us at 07854 027655 for immediate help.";
  }
};
