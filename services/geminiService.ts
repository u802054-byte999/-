
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY as string;
if (!API_KEY) {
  console.error("API_KEY environment variable not set.");
}
const ai = new GoogleGenAI({ apiKey: API_KEY });

const model = ai.models;

export const solveProblemFromImage = async (
  imagePart: { inlineData: { data: string; mimeType: string; } }
): Promise<string> => {
  try {
    const prompt = `你是一位專業的化學與數學老師。請分析這張圖片中的題目。這可能是一道選擇題或問答題。
- 如果是選擇題，請判斷正確答案並提供詳細的中文詳解，解釋為什麼其他選項是錯的。
- 如果是問答題或計算題，請提供詳細的中文計算過程或思考脈絡。
- 你的回答應該清晰、易於理解，並以 Markdown 格式呈現。請直接開始解題，不要有任何開場白。`;

    const response = await model.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          imagePart,
          { text: prompt },
        ],
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error solving problem with Gemini:", error);
    if (error instanceof Error) {
        return `解題時發生錯誤：${error.message}`;
    }
    return "解題時發生未知錯誤。";
  }
};
