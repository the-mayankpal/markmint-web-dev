
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Always initialize GoogleGenAI using the process.env.API_KEY directly as per SDK guidelines.
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async getProjectEstimate(userInput: string) {
    try {
      // Use ai.models.generateContent to query GenAI with both the model name and prompt.
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are an AI consultant for "MarkMint", a high-end digital design agency. 
        A client has asked about a project: "${userInput}".
        Respond professionally with:
        1. A brief enthusiastic acknowledgement of their idea.
        2. High-level steps we would take.
        3. A rough, non-binding estimated timeline.
        Keep it concise and premium in tone.`,
        config: {
          temperature: 0.7,
        },
      });

      // The text property directly returns the extracted string output.
      return response.text;
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "I'm having a moment to think. Please reach out to our human team or try again in a few seconds!";
    }
  }
}

export const geminiService = new GeminiService();
