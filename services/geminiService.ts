
import { GoogleGenAI, Type } from "@google/genai";
import { UserPreferences, Itinerary } from "../types";

const MODEL_NAME = 'gemini-3-flash-preview';

export async function generateItinerary(prefs: UserPreferences): Promise<Itinerary> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `Plan a ${prefs.duration}-day trip to ${prefs.destination}. 
    Style: ${prefs.style.join(', ')}. 
    Budget: ${prefs.budget}. 
    Companions: ${prefs.companions}. 
    Provide a realistic, time-managed itinerary.`;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      systemInstruction: "You are a world-class travel planner. Create detailed, realistic trip itineraries. Use Google Search to ensure places are real and currently active. Your response must be in JSON format.",
      responseMimeType: "application/json",
      tools: [{ googleSearch: {} }],
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          tripTitle: { type: Type.STRING },
          summary: { type: Type.STRING },
          days: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                dayNumber: { type: Type.INTEGER },
                theme: { type: Type.STRING },
                activities: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      time: { type: Type.STRING },
                      title: { type: Type.STRING },
                      description: { type: Type.STRING },
                      location: { type: Type.STRING },
                      costEstimate: { type: Type.STRING }
                    },
                    required: ["time", "title", "description", "location"]
                  }
                }
              },
              required: ["dayNumber", "theme", "activities"]
            }
          }
        },
        required: ["tripTitle", "summary", "days"]
      }
    }
  });

  const itinerary: Itinerary = JSON.parse(response.text);
  
  // Extract grounding sources if available
  const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
  if (groundingChunks) {
    itinerary.groundingSources = groundingChunks
      .filter((chunk: any) => chunk.web)
      .map((chunk: any) => ({
        title: chunk.web.title || 'Source',
        uri: chunk.web.uri
      }));
  }

  return itinerary;
}

export async function refineItinerary(
  currentItinerary: Itinerary, 
  feedback: string,
  prefs: UserPreferences
): Promise<Itinerary> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  const prompt = `Current Itinerary: ${JSON.stringify(currentItinerary)}
    User feedback for modification: "${feedback}"
    Please update the itinerary based on this feedback while maintaining the original preferences: ${JSON.stringify(prefs)}.`;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      systemInstruction: "Update the existing travel itinerary according to user feedback. Keep the JSON structure identical. Ensure the changes are realistic and helpful.",
      responseMimeType: "application/json",
      tools: [{ googleSearch: {} }],
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          tripTitle: { type: Type.STRING },
          summary: { type: Type.STRING },
          days: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                dayNumber: { type: Type.INTEGER },
                theme: { type: Type.STRING },
                activities: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      time: { type: Type.STRING },
                      title: { type: Type.STRING },
                      description: { type: Type.STRING },
                      location: { type: Type.STRING },
                      costEstimate: { type: Type.STRING }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  });

  return JSON.parse(response.text);
}
