const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export const buscarReceitasPorNome = async (nome) => {
  try {
    const response = await fetch(`${BASE_URL}/search.php?s=${nome}`);
    const data = await response.json();
    return data.meals || [];
  } catch (error) {
    console.error("Erro no serviço mealdb (busca nome):", error);
    return [];
  }
};

export const buscarReceitasPorIngrediente = async (ingrediente) => {
  try {
    const response = await fetch(`${BASE_URL}/filter.php?i=${ingrediente}`);
    const data = await response.json();
    return data.meals || [];
  } catch (error) {
    console.error("Erro no serviço mealdb (busca ingrediente):", error);
    return [];
  }
};

export const buscarDetalhesReceita = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
    const data = await response.json();
    if (data.meals && data.meals.length > 0) {
      return data.meals[0];
    }
    return null;
  } catch (error) {
    console.error("Erro no serviço mealdb (detalhes):", error);
    throw error;
  }
};

export const buscarReceitaAleatoria = async () => {
  try {
    const response = await fetch(`${BASE_URL}/random.php`);
    const data = await response.json();
    
    if (data.meals && data.meals.length > 0) {
      return data.meals[0];
    }
    return null;
  } catch (error) {
    console.error("Erro no serviço mealdb (random):", error);
    return null;
  }
};