

import { GoogleGenAI, Type } from "@google/genai";

// Fix: Always use named parameter and process.env.API_KEY directly for initialization as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIHelp = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        systemInstruction: `Você é um assistente virtual da 'AcquaGás Express'.
        Seu objetivo é ajudar o usuário a escolher entre água e gás.
        Explique as diferenças entre galão de 20L, fardos de garrafinhas e tamanhos de botijão de gás (P13 vs P45).
        Seja cordial, rápido e profissional. Mantenha as respostas curtas (máximo 3 parágrafos).`,
      },
    });
    // Fix: Access text property directly without parentheses
    return response.text;
  } catch (error) {
    console.error("AI help error:", error);
    return "Desculpe, estou tendo dificuldades para processar sua dúvida agora. Tente novamente em instantes.";
  }
};