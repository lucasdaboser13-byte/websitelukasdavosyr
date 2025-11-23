
import { GoogleGenAI, Type } from "@google/genai";
import { MuseResponse, Language } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const modelName = 'gemini-2.5-flash';

export const generateSongConcept = async (theme: string, language: Language): Promise<MuseResponse | null> => {
  try {
    let systemContext = "";
    
    if (language === 'en') {
      systemContext = "Act as an ancient bard and composer of epic, Celtic, and Nordic music. Respond in English.";
    } else if (language === 'no') {
      systemContext = "Opptre som en eldgammel skald og komponist av episk, keltisk og nordisk musikk. Svar på norsk.";
    } else {
      systemContext = "Actúa como un antiguo bardo y compositor de música épica, celta y nórdica. Responde en Español.";
    }

    const prompt = `${systemContext}
    Basado en el tema: "${theme}", genera un concepto para una nueva canción.
    Necesito un Título Épico, una breve descripción del Concepto (historia o atmósfera), una estrofa de Letra (poética), y sugerencias de Instrumentación.`;

    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            concept: { type: Type.STRING },
            lyrics: { type: Type.STRING },
            instrumentation: { type: Type.STRING }
          },
          required: ["title", "concept", "lyrics", "instrumentation"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as MuseResponse;
    }
    return null;
  } catch (error) {
    console.error("Error generating song concept:", error);
    return null;
  }
};
