
// This is a server-side file.
// It should be placed in the `api/` directory for platforms like Vercel.

import { GoogleGenAI, Type } from "@google/genai";

export default async function handler(req: Request) {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const { foodText } = await req.json();

    if (!foodText || !foodText.trim()) {
        return new Response(JSON.stringify({ calories: 0 }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
    }

    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API_KEY environment variable not set.");
    }

    const ai = new GoogleGenAI({ apiKey });

    const calorieSchema = {
        type: Type.OBJECT,
        properties: {
            calories: {
                type: Type.INTEGER,
                description: "Estimated calories for the food items."
            }
        },
        required: ["calories"]
    };

    const prompt = `Analyze the following food description and estimate its total calories. Provide only a single integer number representing the total estimated calories. Food: "${foodText}"`;
        
    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: calorieSchema
        }
    });
    
    const jsonString = response.text;
    if (!jsonString) {
        throw new Error("API returned empty response for calorie estimation.");
    }

    const result = JSON.parse(jsonString);

    return new Response(JSON.stringify({ calories: result.calories || 0 }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
    });

  } catch (error: any) {
    console.error("Error in /api/calories:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
