
import { GoogleGenAI, Type } from "@google/genai";

export const resolveSyncConflict = async (localData: any, cloudData: any): Promise<any> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `We have a data conflict in an offline-first app. 
      Local Data: ${JSON.stringify(localData)}
      Cloud Data: ${JSON.stringify(cloudData)}
      Analyze both versions and provide a merged JSON object that represents the most logical combined state.
      Prioritize completeness and newer information where logical.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
             merged: { type: Type.OBJECT, description: "The resolved merged data" },
             reason: { type: Type.STRING, description: "Why this resolution was chosen" }
          },
          required: ["merged"]
        }
      }
    });

    const result = JSON.parse(response.text);
    return result.merged;
  } catch (error) {
    console.error("Gemini Resolution Error:", error);
    // Fallback: Local wins
    return localData;
  }
};
