import { GoogleGenAI } from "@google/genai";
import { AspectRatio, ImageSize, GroundingChunk } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateGardenImage = async (prompt: string, aspectRatio: string, size: string) => {
  try {
    // Determine model based on size requirement
    // Default to gemini-2.5-flash-image for general tasks
    let model = 'gemini-2.5-flash-image';
    
    // Check for supported aspect ratios for the API
    const validRatios = ["1:1", "3:4", "4:3", "9:16", "16:9"];
    // Fallback to 16:9 if the provided ratio is not supported by the model (e.g. 21:9 from types)
    const safeAspectRatio = validRatios.includes(aspectRatio) ? aspectRatio : "16:9";
    
    let imageConfig: any = {
      aspectRatio: safeAspectRatio,
    };

    // Upgrade to gemini-3-pro-image-preview if high quality (2K/4K) is requested
    // This model supports specific imageSize configuration
    if (size === ImageSize.SIZE_2K || size === ImageSize.SIZE_4K) {
        model = 'gemini-3-pro-image-preview';
        imageConfig.imageSize = size;
    }

    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        const base64EncodeString = part.inlineData.data;
        return { imageUrl: `data:image/png;base64,${base64EncodeString}` };
      }
    }
    return { imageUrl: null, error: "Kein Bild generiert." };
  } catch (error: any) {
    console.error("Error generating garden image:", error);
    return { imageUrl: null, error: error.message || "Fehler bei der Bildgenerierung" };
  }
};

export const generateDetailedGardenPlan = async (requirements: string) => {
  try {
    // Using gemini-3-pro-preview for complex text tasks (planning/reasoning)
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Erstelle einen detaillierten Gartenplan basierend auf diesen Anforderungen: ${requirements}. Nutze Markdown Formatierung für Überschriften und Listen.`,
    });
    
    return { plan: response.text };
  } catch (error: any) {
    console.error("Error generating garden plan:", error);
    return { plan: "", error: error.message || "Fehler bei der Planerstellung" };
  }
};

export const searchLocalInspiration = async (query: string) => {
  try {
    // Using gemini-2.5-flash for Google Maps grounding
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Suche nach: ${query} in der Umgebung von Detmold.`,
      config: {
        tools: [{ googleMaps: {} }]
      }
    });

    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    return { 
      text: response.text || "Keine Ergebnisse gefunden.", 
      groundingChunks: chunks as unknown as GroundingChunk[]
    };
  } catch (error: any) {
    console.error("Error searching local inspiration:", error);
    return { text: "Fehler bei der Suche.", groundingChunks: [] };
  }
};