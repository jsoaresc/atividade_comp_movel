import { GoogleGenerativeAI } from "@google/generative-ai";
import { GEMINI_API_KEY } from './keys';

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

export const traduzirReceita = async (nomeReceita, ingredientes, instrucoes) => {

  const prompt = `
    Aja como um tradutor culinário profissional para Português do Brasil.
    
    DADOS ORIGINAIS:
    1. Título: "${nomeReceita}"
    2. Ingredientes e Medidas: ${ingredientes}
    3. Modo de Preparo: ${instrucoes}

    SUA TAREFA:
    Traduza tudo para o Português.
    IMPORTANTE: Converta, sempre que possível, as medidas imperiais (oz, lb, cup) para o sistema métrico (gramas, kg, ml) ou medidas caseiras comuns no Brasil (xícara, colher de sopa).

    FORMATO DE SAÍDA (Texto simples, sem Markdown):
    
    [Título Traduzido]
    
    INGREDIENTES:
    - [Lista traduzida e convertida]
    
    MODO DE PREPARO:
    [Instruções traduzidas em passos claros]
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Erro na Tradução:", error);
    throw error; 
  }
};