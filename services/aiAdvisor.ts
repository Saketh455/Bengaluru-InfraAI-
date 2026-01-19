
import { GoogleGenAI, Type } from "@google/genai";
import { InfrastructureType, SimulationResult } from "../types";

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY as string });

export const getAIUrbanAnalysis = async (
  lat: number,
  lng: number,
  type: InfrastructureType,
  region: string
): Promise<SimulationResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Perform a deep urban analysis for a ${type} at (${lat}, ${lng}) in ${region}, Bengaluru.
      
      Tasks:
      1. Use Google Search for hyper-local land prices, population trends, and existing infrastructure gaps.
      2. Calculate a 'suitabilityScore' (0-100) based on accessibility and demand.
      3. Determine 'priorityRanking' (Critical, High, Medium, Low).
      4. Provide 'aiReasoning' as a point-wise list of justifications.
      5. Estimate accessibility and growth percentages.
      
      CRITICAL: DO NOT use markdown headers (###) in the text fields. Use clean point-wise lists starting with '-'.`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suitabilityScore: { type: Type.NUMBER },
            predictedImpact: { type: Type.STRING },
            priorityRanking: { type: Type.STRING },
            equityImpact: { type: Type.STRING },
            accessibilityScore: { type: Type.NUMBER },
            populationGrowthFactor: { type: Type.NUMBER },
            landPriceEstimate: { type: Type.STRING },
            demographicInsight: { type: Type.STRING },
            spatialFeasibility: { type: Type.STRING },
            aiReasoning: { type: Type.STRING },
            estimatedBudget: { type: Type.STRING }
          },
          required: ["suitabilityScore", "predictedImpact", "aiReasoning"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Analysis failed:", error);
    return {
      suitabilityScore: 70,
      predictedImpact: "Positive urban development expected.",
      priorityRanking: "High",
      equityImpact: "Medium",
      accessibilityScore: 65,
      populationGrowthFactor: 80,
      aiReasoning: "- Location shows strong growth potential.\n- Connectivity to major arterials is adequate.\n- Site provides critical density coverage.",
      spatialFeasibility: "Requires Review"
    };
  }
};

export const getBarrenLandSuggestions = async (region: string): Promise<string> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `List 3 specific sites or barren land pockets in ${region}, Bengaluru suitable for new infrastructure. 
    Provide the output as a point-wise list. 
    STRIP ALL MARKDOWN HEADERS (###).`,
    config: { tools: [{ googleSearch: {} }] }
  });
  // Clean headers if model ignores instruction
  return response.text.replace(/#+\s?/g, '');
};
