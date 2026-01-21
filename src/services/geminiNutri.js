import { GoogleGenerativeAI } from "@google/generative-ai";
import { GEMINI_API_KEY } from './keys';

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

export const consultarNutricionista = async (nomeReceita, ingredientes) => {

  const prompt = `
    Aja como um nutricionista esportivo e funcional.
    Analise a receita: "${nomeReceita}"
    Ingredientes: ${ingredientes}.

    Por favor, forneça uma resposta estruturada exatamente nestes 3 passos:
    
    1. Estimativa Calórica: Calcule uma estimativa aproximada das calorias de cada ingrediente e as calorias totais desta receita baseada nos ingredientes (não precisa ser exato, apenas uma estimativa educada).
    
    2. Para Queimar: Diga quanto tempo de atividade física (ex: corrida moderada ou musculação) seria necessário para queimar essas calorias.
    
    3. Versão Fit: Sugira uma versão alternativa dessa receita trocando os ingredientes mais calóricos por opções saudáveis.

    Seja direto e objetivo. Não use formatação Markdown (como negrito **), use apenas texto simples.
    IMPORTANTE: Converta, sempre que possível, as medidas imperiais (oz, lb, cup) para o sistema métrico (gramas, kg, ml) ou medidas caseiras comuns no Brasil (xícara, colher de sopa).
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