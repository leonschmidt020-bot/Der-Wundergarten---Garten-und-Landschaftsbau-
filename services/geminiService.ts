import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';

let genAI: GoogleGenAI | null = null;

const getAIClient = async (): Promise<GoogleGenAI> => {
  if (genAI) return genAI;

  let key = '';

  // 1. Try AI Studio injection
  if (window.aistudio && window.aistudio.hasSelectedApiKey) {
     const hasKey = await window.aistudio.hasSelectedApiKey();
     if(hasKey) {
       // Just pass a placeholder, the internal proxy handles it
       key = (typeof process !== 'undefined' && process.env?.API_KEY) || 'unavailable';
     }
  }

  // 2. Try Process Env (if injected by bundler/environment)
  if (!key && typeof process !== 'undefined' && process.env && process.env.API_KEY) {
    key = process.env.API_KEY;
  }

  if (key) {
    genAI = new GoogleGenAI({ apiKey: key });
    return genAI;
  }

  throw new Error("API Key missing");
};

export const chatWithFritzi = async (
  history: { role: string; parts: { text: string }[] }[],
  message: string,
  imagePart?: { inlineData: { data: string; mimeType: string } }
) => {
  const ai = await getAIClient();

  const contentParts: any[] = [{ text: message }];
  if (imagePart) {
    contentParts.push(imagePart);
  }

  // Use Flash for speed and reliability in chat context
  // "gemini-3-pro-preview" is great but sometimes hits limits or is overkill for simple menu chat
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [
      ...history,
      {
        role: 'user',
        parts: contentParts
      }
    ],
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      // No thinking config needed for flash, makes it faster
      tools: [{ googleMaps: {} }],
    }
  });

  return response;
};