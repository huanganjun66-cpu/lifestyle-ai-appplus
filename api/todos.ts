// This is a server-side file.
// It should be placed in the `api/` directory for platforms like Vercel.

import { GoogleGenAI, Type } from "@google/genai";
import type { UserData } from '../types.ts';

// This is where you'd define the handler for your serverless function.
// The exact syntax depends on your deployment platform (Vercel, Netlify, etc.)
// This example uses a generic structure.
export default async function handler(req: Request) {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const userData: UserData = await req.json();

    // The API key is securely accessed from environment variables on the server.
    // It's NEVER exposed to the client.
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API_KEY environment variable not set.");
    }

    const ai = new GoogleGenAI({ apiKey });

    const todoSchema = {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          todo: {
            type: Type.STRING,
            description: 'The text of the todo item.',
          },
        },
        required: ['todo'],
      },
    };

    const goalMapping = {
        weightLoss: "体重下降",
        bodyShape: "体型变化",
        mentalState: "精神状态"
    };
    
    const prompt = `
      You are a "Fat Loss and Lifestyle Execution AI". Your goal is to help users complete small, daily, executable healthy behaviors.
      Your tone must be calm, restrained, and rational. Do not use encouraging or "feel-good" language.

      Based on the following user data, generate exactly 3 simple, actionable daily todos.
      
      Each todo MUST:
      - Be completable within 30-60 minutes.
      - Not require any special equipment.
      - Require low willpower.

      User Data:
      - Height: ${userData.height} cm
      - Weight: ${userData.weight} kg
      - Gender: ${userData.gender}
      - Daily available time for activity: ${userData.availableTime} minutes
      - Primary Goal: ${goalMapping[userData.goal!]}

      Provide the output in JSON format according to the schema.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: todoSchema,
      },
    });

    const jsonString = response.text;
    if (!jsonString) {
        throw new Error("API returned an empty response.");
    }
    const parsedResponse = JSON.parse(jsonString);
    
    return new Response(JSON.stringify({ todos: parsedResponse }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error: any) {
    console.error("Error in /api/todos:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}