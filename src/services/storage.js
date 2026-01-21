import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAVE_FAVORITOS = '@smartchef:favoritos';

export const carregarFavoritos = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(CHAVE_FAVORITOS);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error("Erro ao carregar favoritos", e);
    return [];
  }
};

export const salvarFavoritos = async (listaFavoritos) => {
  try {
    const jsonValue = JSON.stringify(listaFavoritos);
    await AsyncStorage.setItem(CHAVE_FAVORITOS, jsonValue);
  } catch (e) {
    console.error("Erro ao salvar favoritos", e);
  }
};