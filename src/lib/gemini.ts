import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn("GEMINI_API_KEY is not defined. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export interface WasteAnalysisResult {
  predictedClass: string;
  confidence: number;
  description: string;
  environmentalImpact: {
    soil: string;
    water: string;
    air: string;
    decompositionTime: string;
    threatLevel: "Low" | "Medium" | "High" | "Critical";
  };
  healthRisks: string;
  disposalGuidance: {
    disposal: string[];
    recycling: string[];
  };
}

export async function analyzeWasteImage(base64Image: string): Promise<WasteAnalysisResult | null> {
  if (!apiKey) throw new Error("API Key missing");

  const prompt = `Analyze this image of waste. Classify it into one of these categories: Plastic, Paper, Metal, Glass, Organic, E-Waste. 
  Provide detailed environmental impact, health risks, and disposal/recycling guidance.
  Be specific and accurate. Ensure the confidence score reflects how clear the image is.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: "image/jpeg",
            },
          },
          { text: prompt },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            predictedClass: { type: Type.STRING, description: "One of: Plastic, Paper, Metal, Glass, Organic, E-Waste" },
            confidence: { type: Type.NUMBER, description: "Confidence score between 0 and 1" },
            description: { type: Type.STRING, description: "Short description of the item" },
            environmentalImpact: {
              type: Type.OBJECT,
              properties: {
                soil: { type: Type.STRING },
                water: { type: Type.STRING },
                air: { type: Type.STRING },
                decompositionTime: { type: Type.STRING },
                threatLevel: { type: Type.STRING, enum: ["Low", "Medium", "High", "Critical"] },
              }
            },
            healthRisks: { type: Type.STRING },
            disposalGuidance: {
              type: Type.OBJECT,
              properties: {
                disposal: { type: Type.ARRAY, items: { type: Type.STRING } },
                recycling: { type: Type.ARRAY, items: { type: Type.STRING } },
              }
            }
          },
          required: ["predictedClass", "confidence", "description", "environmentalImpact", "healthRisks", "disposalGuidance"]
        }
      },
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text) as WasteAnalysisResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return null;
  }
}
