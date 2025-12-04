import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateConcept = async (topic: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a short, creative, and engaging video concept script summary (max 100 words) for a company culture video about: "${topic}". 
      Format it as a pitch: "Concept Name: [Name]\n\nVisual: [Description]\n\nAudio: [Description]"`,
    });
    return response.text || "Could not generate concept.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating concept. Please try again.";
  }
};