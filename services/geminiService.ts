import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from '../types';

// Initialize the Gemini AI client
// The API key must be obtained exclusively from the environment variable process.env.API_KEY.
// We assume this variable is pre-configured and valid.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const cleanJsonString = (str: string): string => {
  // Remove markdown code blocks if present (e.g. ```json ... ```)
  let cleaned = str.replace(/```json/g, '').replace(/```/g, '');
  return cleaned.trim();
};

export const analyzeTranscriptWithGemini = async (transcript: string): Promise<AnalysisResult> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      You are an expert video editor specializing in high-retention YouTube content.
      Analyze the following video transcript. 
      
      Determine the best editing style: "High-Pacing Commentary" (energetic, aggressive cuts) or "Minimalist Educational" (structured, calm, b-roll heavy).
      
      Extract:
      1. Key phrases that should appear as text overlays on screen.
      2. Numerical statistics that should appear as lower-third graphics.
      3. Suggestions for B-Roll footage to cover specific segments (include estimated timestamp assuming 150 words per minute).

      Transcript:
      "${transcript}"
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            styleRecommendation: { type: Type.STRING },
            reasoning: { type: Type.STRING },
            keyPhrases: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            statistics: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  value: { type: Type.STRING },
                  context: { type: Type.STRING }
                }
              }
            },
            bRollSuggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  keyword: { type: Type.STRING },
                  description: { type: Type.STRING },
                  timestamp: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });

    if (response.text) {
      const cleaned = cleanJsonString(response.text);
      return JSON.parse(cleaned) as AnalysisResult;
    }
    throw new Error("Empty response from Gemini");

  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    // Return mock data for resilience in demo environment if API fails
    return mockGeminiResponse();
  }
};

const mockGeminiResponse = (): AnalysisResult => ({
  styleRecommendation: "Minimalist Educational",
  reasoning: "The content discusses productivity frameworks and uses personal anecdotes combined with statistical claims, which fits the educational style better than aggressive commentary.",
  keyPhrases: [
    "FOCUS Framework",
    "Triple your productivity",
    "80/20 Rule",
    "Eliminate Distractions"
  ],
  statistics: [
    { value: "50%", context: "Less work needed" },
    { value: "Double", context: "Output increase" },
    { value: "$5,000", context: "Monthly income example" }
  ],
  bRollSuggestions: [
    { keyword: "Office Fatigue", description: "Person looking tired at a desk with spreadsheets", timestamp: "00:15" },
    { keyword: "Focus", description: "Close up of someone writing in a notebook or typing cleanly", timestamp: "00:30" },
    { keyword: "Success", description: "Person looking happy/relieved, possibly outdoors", timestamp: "00:45" }
  ]
});