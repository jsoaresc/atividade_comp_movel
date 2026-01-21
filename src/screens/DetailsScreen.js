import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  ActivityIndicator, 
  ScrollView, 
  TouchableOpacity, 
  Alert, 
  Linking,
  BackHandler 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { consultarChefIA } from '../services/gemini';
import { consultarNutricionista } from '../services/geminiNutri'; 
import { traduzirReceita } from '../services/geminiTranslator'; 
import { colors } from '../styles/colors'; 

export default function DetailsScreen({ receita, onVoltar, ehFavorito, onToggleFavorito }) {  // --- CHEF ---
  const [dicaChef, setDicaChef] = useState('');
  const [carregandoChef, setCarregandoChef] = useState(false);
  const [chefExpandido, setChefExpandido] = useState(true);

  const [dicaNutri, setDicaNutri] = useState('');
  const [carregandoNutri, setCarregandoNutri] = useState(false);
  const [nutriExpandido, setNutriExpandido] = useState(true);

  const [traducao, setTraducao] = useState('');
  const [carregandoTraducao, setCarregandoTraducao] = useState(false);
  const [traducaoExpandido, setTraducaoExpandido] = useState(true);

  useEffect(() => {
    const lidarComBotaoVoltar = () => {
      onVoltar();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      lidarComBotaoVoltar
    );

    return () => backHandler.remove();
  }, [onVoltar]);

  const getIngredientesComMedidas = () => {
    let lista = [];
    for (let i = 1; i <= 20; i++) {
      const ing = receita[`strIngredient${i}`];
      const measure = receita[`strMeasure${i}`];
      
      if (ing && ing.trim() !== "") {
        const itemCompleto = (measure && measure.trim() !== "") 
          ? `${measure} ${ing}` 
          : ing;
        lista.push(itemCompleto);
      }
    }
    return lista.join(", ");
  };

  const falarComChef = async () => {
    setCarregandoChef(true);
    setChefExpandido(true);
    try {
      const ingredientes = getIngredientesComMedidas();
      const resposta = await consultarChefIA(receita.strMeal, ingredientes);
      setDicaChef(resposta);
    } catch (error) {
      Alert.alert("Erro", "O Chef não respondeu.");
    } finally {
      setCarregandoChef(false);
    }
  };

  const falarComNutricionista = async () => {
    setCarregandoNutri(true);
    setNutriExpandido(true);
    try {
      const ingredientes = getIngredientesComMedidas();
      const resposta = await consultarNutricionista(receita.strMeal, ingredientes);
      setDicaNutri(resposta);
    } catch (error) {
      Alert.alert("Erro", "O Nutricionista não respondeu.");
    } finally {
      setCarregandoNutri(false);
    }
  };

  const falarComTradutor = async () => {
    setCarregandoTraducao(true);
    setTraducaoExpandido(true);
    try {
      const ingredientes = getIngredientesComMedidas();
      const resposta = await traduzirReceita(receita.strMeal, ingredientes, receita.strInstructions);
      setTraducao(resposta);
    } catch (error) {
      Alert.alert("Erro", "O Tradutor falhou.");
    } finally {
      setCarregandoTraducao(false);
    }
  };

  const renderizarIngredientes = () => {
    let lista = []; 
    for (let i = 1; i <= 20; i++) {
      const ing = receita[`strIngredient${i}`];
      const measure = receita[`strMeasure${i}`];
      if (ing && ing.trim() !== "") {
        lista.push(`${measure ? measure : ''} ${ing}`);
      }
    }
    return lista.map((item, index) => (
      <Text key={index} style={styles.textoIngrediente}>• {item}</Text>
    ));
  };

  const abrirFonteOriginal = () => {
    if (receita.strSource) {
      Linking.openURL(receita.strSource).catch(err => {
        Alert.alert("Erro", "Não foi possível abrir o link.");
      });
    }
  };

  const algumaCarregando = carregandoChef || carregandoNutri || carregandoTraducao;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollDetails}>
        
        <View style={styles.imageContainer}>
          <Image source={{ uri: receita.strMealThumb }} style={styles.imagemDetalhe} />
          
          <TouchableOpacity onPress={onVoltar} style={styles.btnVoltarFlutuante}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>

          <TouchableOpacity onPress={onToggleFavorito} style={styles.btnFavoritoFlutuante}>
            <Ionicons 
              name={ehFavorito ? "heart" : "heart-outline"} 
              size={28} 
              color={ehFavorito ? "red" : colors.text}
            />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.tituloDetalhe}>{receita.strMeal}</Text>
        <Text style={styles.categoriaDetalhe}>
          {receita.strCategory} | {receita.strArea}
        </Text>

        <View style={styles.grupoIA}>
          <TouchableOpacity 
            style={[styles.botaoIA, { backgroundColor: colors.ai.primary }]} 
            onPress={falarComChef}
            disabled={algumaCarregando}
          >
            <Text style={styles.textoBotaoIA}>Dicas do Chef</Text>
          </TouchableOpacity>
          {carregandoChef && <ActivityIndicator size="small" color={colors.ai.primary} style={styles.loader}/>}
          {dicaChef !== '' && (
            <View style={[styles.boxResposta, { borderColor: colors.ai.border, backgroundColor: colors.ai.background }]}>
              <TouchableOpacity style={styles.headerExpandivel} onPress={() => setChefExpandido(!chefExpandido)}>
                <Text style={[styles.tituloResposta, { color: colors.ai.secondary }]}>O Chef diz:</Text>
                <Text style={{ fontSize: 18, color: colors.ai.secondary }}>{chefExpandido ? '▲' : '▼'}</Text>
              </TouchableOpacity>
              {chefExpandido && <Text style={[styles.textoResposta, { color: colors.ai.secondary, marginTop: 10 }]}>{dicaChef}</Text>}
            </View>
          )}
        </View>

        <View style={styles.grupoIA}>
          <TouchableOpacity 
            style={[styles.botaoIA, { backgroundColor: colors.nutri.primary }]} 
            onPress={falarComNutricionista}
            disabled={algumaCarregando}
          >
            <Text style={styles.textoBotaoIA}>Análise Nutricional</Text>
          </TouchableOpacity>
          {carregandoNutri && <ActivityIndicator size="small" color={colors.nutri.primary} style={styles.loader}/>}
          {dicaNutri !== '' && (
            <View style={[styles.boxResposta, { borderColor: colors.nutri.border, backgroundColor: colors.nutri.background }]}>
              <TouchableOpacity style={styles.headerExpandivel} onPress={() => setNutriExpandido(!nutriExpandido)}>
                <Text style={[styles.tituloResposta, { color: colors.nutri.secondary }]}>O Nutricionista diz:</Text>
                <Text style={{ fontSize: 18, color: colors.nutri.secondary }}>{nutriExpandido ? '▲' : '▼'}</Text>
              </TouchableOpacity>
              {nutriExpandido && <Text style={[styles.textoResposta, { color: colors.nutri.secondary, marginTop: 10 }]}>{dicaNutri}</Text>}
            </View>
          )}
        </View>

        <View style={styles.grupoIA}>
          <TouchableOpacity 
            style={[styles.botaoIA, { backgroundColor: colors.translator.primary }]} 
            onPress={falarComTradutor}
            disabled={algumaCarregando}
          >
            <Text style={styles.textoBotaoIA}>Traduzir Receita - PT-BR</Text>
          </TouchableOpacity>
          {carregandoTraducao && <ActivityIndicator size="small" color={colors.translator.primary} style={styles.loader}/>}
          {traducao !== '' && (
            <View style={[styles.boxResposta, { borderColor: colors.translator.border, backgroundColor: colors.translator.background }]}>
              <TouchableOpacity style={styles.headerExpandivel} onPress={() => setTraducaoExpandido(!traducaoExpandido)}>
                <Text style={[styles.tituloResposta, { color: colors.translator.secondary }]}>Tradução:</Text>
                <Text style={{ fontSize: 18, color: colors.translator.secondary }}>{traducaoExpandido ? '▲' : '▼'}</Text>
              </TouchableOpacity>
              {traducaoExpandido && <Text style={[styles.textoResposta, { color: colors.translator.secondary, marginTop: 10 }]}>{traducao}</Text>}
            </View>
          )}
        </View>

        <View style={styles.secao}>
          <Text style={styles.subtitulo}>Ingredientes (Original):</Text>
          {renderizarIngredientes()}
        </View>

        <View style={styles.secao}>
          <Text style={styles.subtitulo}>Instruções (Original):</Text>
          <Text style={styles.textoInstrucoes}>{receita.strInstructions}</Text>
        </View>

        {receita.strSource && receita.strSource.trim() !== "" && (
          <View style={styles.secaoFonte}>
            <View style={styles.divisor} />
            <Text style={styles.textoFonteLabel}>Gostou? Veja a receita original:</Text>
            
            <TouchableOpacity style={styles.botaoFonte} onPress={abrirFonteOriginal}>
              <Ionicons name="link-outline" size={20} color={colors.primary} style={{ marginRight: 8 }} />
              <Text style={styles.textoFonteLink}>Acessar Fonte Original</Text>
            </TouchableOpacity>
          </View>
        )}

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scrollDetails: { paddingBottom: 30 },
  
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 300,
  },
  imagemDetalhe: { 
    width: '100%', 
    height: '100%',
  },
  btnVoltarFlutuante: {
    position: 'absolute',
    top: 40,
    left: 20,
    backgroundColor: 'rgba(255,255,255,0.7)',
    padding: 8,
    borderRadius: 20,
    elevation: 5,
  },
  btnFavoritoFlutuante: {
    position: 'absolute',
    top: 40,
    right: 20,
    backgroundColor: 'rgba(255,255,255,0.7)',
    padding: 8,
    borderRadius: 20,
    elevation: 5,
  },

  tituloDetalhe: { fontSize: 26, fontWeight: 'bold', padding: 15, textAlign: 'center', color: colors.text },
  categoriaDetalhe: { textAlign: 'center', color: colors.textLight, marginBottom: 10 },
  secao: { paddingHorizontal: 20, marginBottom: 20 },
  subtitulo: { fontSize: 20, fontWeight: 'bold', color: colors.primary, marginBottom: 10 },
  textoIngrediente: { fontSize: 16, marginBottom: 5, color: colors.text },
  textoInstrucoes: { fontSize: 16, lineHeight: 24, textAlign: 'justify', color: colors.text },

  grupoIA: {
    marginBottom: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
    width: '100%',
  },
  botaoIA: {
    width: '100%',
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    elevation: 2,
  },
  textoBotaoIA: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  loader: { marginTop: 10 },
  boxResposta: {
    marginTop: 10,
    width: '100%',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
  },
  headerExpandivel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tituloResposta: {
    fontWeight: 'bold',
    fontSize: 14,
    textTransform: 'uppercase',
  },
  textoResposta: {
    fontSize: 15,
    lineHeight: 22,
  },
  secaoFonte: {
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 40,
    alignItems: 'center',
  },
  divisor: {
    height: 1,
    backgroundColor: '#eee',
    width: '100%',
    marginBottom: 20,
  },
  textoFonteLabel: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 10,
  },
  botaoFonte: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.background,
  },
  textoFonteLink: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: 14,
  }
});