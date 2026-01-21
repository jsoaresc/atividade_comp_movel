import { GoogleGenerativeAI } from "@google/generative-ai";
import { GEMINI_API_KEY } from './keys';

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

export const consultarChefIA = async (nomeReceita, ingredientes) => {
  const prompt = `Você deve agir como um chef profissional. 
  Tenho essa receita: ${nomeReceita} com os ingredientes: ${ingredientes}. 
  Me dê 3 dicas curtas para melhorar esse prato e depois, 
  forneça uma sugestão de bebida para acompanhar. 
  Seja direto e objetivo. Não use formatação Markdown (como negrito **), use apenas texto simples.
`;

  try {

    const result = await model.generateContent(prompt);
    
    const response = await result.response;
    const text = response.text();
    
    return text;

  } catch (error) {
    console.error("Erro na IA:", error);
    throw error; 
  }
};