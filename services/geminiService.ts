import { GoogleGenAI, Type } from "@google/genai";

export async function generateGrowthStrategy(businessType: string, targetPlatform: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Create a high-impact marketing growth strategy for a '${businessType}' business focusing on '${targetPlatform}'.`,
    config: {
      systemInstruction: "You are the Head of Growth at ProfitMaker Digital Consultants. You provide aggressive, expert-level, and data-driven marketing advice. Keep it punchy, professional, and actionable.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          strategyTitle: { type: Type.STRING },
          coreHook: { type: Type.STRING, description: "A viral hook or unique value prop" },
          steps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                phase: { type: Type.STRING },
                action: { type: Type.STRING }
              }
            }
          },
          projectedOutcome: { type: Type.STRING }
        },
        required: ["strategyTitle", "coreHook", "steps", "projectedOutcome"]
      }
    }
  });

  return JSON.parse(response.text);
}