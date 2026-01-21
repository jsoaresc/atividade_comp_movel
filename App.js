import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Provider as PaperProvider, BottomNavigation } from 'react-native-paper';

import HomeScreen from './src/screens/HomeScreen';
import DetailsScreen from './src/screens/DetailsScreen';
import FavoritesScreen from './src/screens/FavoritesScreen';

import { 
  buscarReceitasPorIngrediente, 
  buscarDetalhesReceita, 
  buscarReceitasPorNome,
  buscarReceitaAleatoria
} from './src/services/mealdb';

import { colors } from './src/styles/colors';
import { globalStyles } from './src/styles/globalStyles';

import { carregarFavoritos, salvarFavoritos } from './src/services/storage';

export default function App() {
  const [receitas, setReceitas] = useState([]); 
  const [receitaSelecionada, setReceitaSelecionada] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [favoritos, setFavoritos] = useState([]);

  const [textoBusca, setTextoBusca] = useState('');
  const [tipoBusca, setTipoBusca] = useState('nome'); 

  const [index, setIndex] = useState(0); 
  const [routes] = useState([
    { key: 'home', title: 'Buscar', focusedIcon: 'magnify', unfocusedIcon: 'magnify' },
    { key: 'favorites', title: 'Favoritos', focusedIcon: 'heart', unfocusedIcon: 'heart-outline' },
  ]);

  useEffect(() => {
    const initApp = async () => {
      const dadosSalvos = await carregarFavoritos();
      setFavoritos(dadosSalvos);
      setTextoBusca('Beef'); 
      setTipoBusca('nome');
      await buscarReceitas('Beef', 'nome');
    };
    initApp();
  }, []);

  useEffect(() => {
    if (index === 0) {
      buscarReceitas(textoBusca || 'Beef', tipoBusca);
    } else if (index === 1) {
      carregarListaFavoritos();
    }
  }, [index]); 

  const surpreendaMe = async () => {
    setCarregando(true);
    try {
      const receitaRandom = await buscarReceitaAleatoria();
      
      if (receitaRandom) {
        setReceitaSelecionada(receitaRandom);
      } else {
        Alert.alert("Ops", "Não foi possível encontrar uma receita aleatória agora.");
      }
    } catch (error) {
      Alert.alert("Erro", "Falha na busca aleatória.");
    } finally {
      setCarregando(false);
    }
  };

  const toggleFavorito = (idReceita) => {
    let novaLista;
    if (favoritos.includes(idReceita)) {
      novaLista = favoritos.filter(id => id !== idReceita);
    } else {
      novaLista = [...favoritos, idReceita];
    }
    setFavoritos(novaLista);
    salvarFavoritos(novaLista);

    if (index === 1) {
      setReceitas(prev => prev.filter(item => item.idMeal !== idReceita));
    }
  };

  const carregarListaFavoritos = async () => {
    if (favoritos.length === 0) {
      setReceitas([]);
      return;
    }
    setCarregando(true);
    setReceitas([]);
    try {
      const promessas = favoritos.map(id => buscarDetalhesReceita(id));
      const resultados = await Promise.all(promessas);
      const listaLimpa = resultados.filter(item => item !== null);
      setReceitas(listaLimpa);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar a sua lista de favoritos.");
    } finally {
      setCarregando(false);
    }
  };

  const buscarReceitas = async (termo, tipo) => {
    if (!termo || termo.trim() === '') return;
    setCarregando(true);
    setReceitas([]);
    try {
      let listaReceitas = [];
      if (tipo === 'ingrediente') {
        listaReceitas = await buscarReceitasPorIngrediente(termo);
      } else {
        listaReceitas = await buscarReceitasPorNome(termo);
      }
      setReceitas(listaReceitas || []);
    } catch (erro) {
      Alert.alert("Erro", "Falha ao buscar receitas.");
    } finally {
      setCarregando(false);
    }
  };

  const selecionarReceita = async (id) => {
    setCarregando(true);
    try {
      const receitaCompleta = await buscarDetalhesReceita(id);
      if (receitaCompleta) {
        setReceitaSelecionada(receitaCompleta);
      } else {
        Alert.alert("Erro", "Detalhes não encontrados.");
      }
    } catch (erro) {
      Alert.alert("Erro", "Não foi possível carregar os detalhes.");
    } finally {
      setCarregando(false);
    }
  };

const renderScene = ({ route }) => {
    switch (route.key) {
      case 'home':
        return (
          <HomeScreen 
            receitas={receitas} 
            onBuscar={buscarReceitas} 
            onSelecionarReceita={selecionarReceita}
            textoBusca={textoBusca}
            setTextoBusca={setTextoBusca}
            tipoBusca={tipoBusca}
            setTipoBusca={setTipoBusca}
            favoritos={favoritos}
            onToggleFavorito={toggleFavorito}
            onSurpreendaMe={surpreendaMe}
          />
        );
      case 'favorites':
        return (
          <FavoritesScreen
            receitas={receitas}
            onSelecionarReceita={selecionarReceita}
            favoritos={favoritos}
            onToggleFavorito={toggleFavorito}
            onVoltarParaBusca={() => setIndex(0)} 
          />
        );
      default:
        return null;
    }
  };

  return (
    <PaperProvider>
      <View style={globalStyles.container}>
        <StatusBar style="auto" />
        
        {carregando && (
          <View style={{ 
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, 
            justifyContent: 'center', alignItems: 'center', zIndex: 99, 
            backgroundColor: 'rgba(255,255,255,0.8)' 
          }}>
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        )}

        {receitaSelecionada ? (
          <DetailsScreen 
            receita={receitaSelecionada} 
            onVoltar={() => setReceitaSelecionada(null)}
            ehFavorito={favoritos.includes(receitaSelecionada.idMeal)}
            onToggleFavorito={() => toggleFavorito(receitaSelecionada.idMeal)}
          />
        ) : (
          <BottomNavigation
            navigationState={{ index, routes }}
            onIndexChange={setIndex}
            renderScene={renderScene}
            barStyle={{ backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#eee' }}
            activeColor={colors.primary}
            inactiveColor={colors.textLight}
          />
        )}
      </View>
    </PaperProvider>
  );
}