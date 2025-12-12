"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { setGlobalDispatcher, ProxyAgent } from 'undici';

// Attempt to configure proxy if environment variables are set
const proxyUrl = process.env.HTTPS_PROXY || process.env.HTTP_PROXY;
if (proxyUrl) {
  try {
    const dispatcher = new ProxyAgent(proxyUrl);
    setGlobalDispatcher(dispatcher);
    console.log(`[Proxy] Configured global dispatcher for ${proxyUrl}`);
  } catch (error) {
    console.error("[Proxy] Failed to configure dispatcher:", error);
  }
}

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || "");

export async function analyzeVibe(formData: FormData) {
  const file = formData.get("file") as File | null;
  const text = formData.get("text") as string | null;

  if (!process.env.GOOGLE_API_KEY) {
    return { error: "Missing Google API Key" };
  }

  try {
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      generationConfig: { responseMimeType: "application/json" }
    }); // Using 1.5-flash for speed/reliability in this demo context, can be swapped for 3-pro-preview

    let prompt = `
      Analyze this input (image or text) which represents a sports event "vibe".
      Extract the following details strictly as a JSON object:
      {
        "title": "A catchy title for the event",
        "sportType": "Type of sport (e.g. Basketball, Yoga)",
        "date": "ISO 8601 date string (future date, infer if missing e.g. next Friday 8pm)",
        "location": "Location text",
        "price": number (0 if free),
        "currency": "USD",
        "description": "A short, energetic description based on the vibe",
        "tags": ["Array", "of", "Hashtags"]
      }
      If details are missing, infer reasonable defaults based on the context.
    `;

    if (text) {
      prompt += `\nAdditional context: ${text}`;
    }

    const parts: (string | { inlineData: { data: string; mimeType: string } })[] = [prompt];

    if (file && file.size > 0) {
      const arrayBuffer = await file.arrayBuffer();
      const base64Data = Buffer.from(arrayBuffer).toString("base64");
      
      parts.push({
        inlineData: {
          data: base64Data,
          mimeType: file.type,
        },
      });
    }

    const result = await model.generateContent(parts);
    const response = await result.response;
    let textResponse = response.text();

    // Cleanup JSON if markdown blocks are present
    textResponse = textResponse.replace(/```json/g, "").replace(/```/g, "").trim();

    return { data: JSON.parse(textResponse) };

  } catch (error) {
    console.error("Gemini Error:", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    if (errorMessage.includes("fetch failed")) {
        return { error: "Network Error: Could not connect to Google API. Please check your network/proxy." };
    }
    
    return { error: `Gemini Error: ${errorMessage}` };
  }
}
