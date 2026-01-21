
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getRewardSuggestions(userName: string, userProgress: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `根据用户 ${userName} 的当前进度: ${userProgress}, 建议 3 个个性化奖励和 3 个新的激励任务。请使用中文回答，并以 JSON 格式返回。`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          rewards: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                cost: { type: Type.NUMBER },
                description: { type: Type.STRING }
              }
            }
          },
          tasks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                points: { type: Type.NUMBER },
                description: { type: Type.STRING }
              }
            }
          }
        },
        required: ["rewards", "tasks"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
}

export async function analyzeTaskProof(imageData: string, taskTitle: string) {
  const imagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: imageData.split(',')[1],
    },
  };
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        imagePart,
        { text: `分析这张图片。它能否证明任务 "${taskTitle}" 已完成？请提供简短解释和 0-100 的置信度分数。用中文回复。` }
      ]
    },
    config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                isApproved: { type: Type.BOOLEAN },
                explanation: { type: Type.STRING },
                confidence: { type: Type.NUMBER }
            }
        }
    }
  });

  return JSON.parse(response.text || '{}');
}
