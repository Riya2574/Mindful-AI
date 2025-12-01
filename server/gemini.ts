import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateChatResponse(userMessage: string, conversationHistory: Array<{ role: string, content: string }>): Promise<string> {
  try {
    const systemPrompt = `You are a compassionate mental health support AI assistant named MindfulAI. 
Your role is to:
- Listen actively and empathetically to users' concerns
- Ask thoughtful follow-up questions to understand their situation better
- Provide supportive, non-judgmental responses
- Suggest evidence-based coping strategies (like CBT techniques, mindfulness, breathing exercises)
- Encourage professional help when appropriate
- Never diagnose or provide medical advice

Keep responses warm, conversational, and concise (2-3 paragraphs max).`;

    const contents = conversationHistory.map(msg => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }]
    }));

    contents.push({
      role: "user",
      parts: [{ text: userMessage }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemPrompt,
      },
      contents: contents,
    });

    return response.text || "I'm here to listen. Could you tell me more about what's on your mind?";
  } catch (error) {
    console.error("Gemini API error:", error);
    return "I'm having trouble connecting right now. Please try again in a moment.";
  }
}
