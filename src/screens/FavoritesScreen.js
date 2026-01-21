import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import RecipeCard from '../components/RecipeCard';
import { colors } from '../styles/colors';
import { globalStyles } from '../styles/globalStyles';

export default function FavoritesScreen({ 
  receitas, 
  onSelecionarReceita, 
  favoritos, 
  onToggleFavorito,
  onVoltarParaBusca 
}) {

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[globalStyles.title, {textAlign: 'center'}]}>Meus Favoritos</Text>
      </View>

      <ScrollView contentContainerStyle={styles.listaContainer}>
        {receitas && receitas.length > 0 ? (
          receitas.map((item) => (
            <RecipeCard 
              key={item.idMeal}
              receita={item}
              onPress={() => onSelecionarReceita(item.idMeal)}
              ehFavorito={favoritos.includes(item.idMeal)}
              onFavoritar={() => onToggleFavorito(item.idMeal)}
            />
          ))
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons name="heart-dislike-outline" size={60} color="#ccc" />
            <Text style={styles.textoVazio}>Sua lista de favoritos está vazia.</Text>
            
            {/* Aqui mantemos um botão opcional caso ele queira clicar para voltar */}
            <TouchableOpacity style={styles.btnVoltarVazio} onPress={onVoltarParaBusca}>
              <Text style={styles.txtVoltarVazio}>Ir para Busca</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.backgroundList },
  header: { padding: 20, backgroundColor: colors.background, borderBottomWidth: 1, borderBottomColor: colors.border, marginBottom: 10 },
  listaContainer: { padding: 15, paddingBottom: 40 },
  emptyContainer: { alignItems: 'center', marginTop: 50 },
  textoVazio: { marginTop: 10, textAlign: 'center', color: colors.textLight, fontSize: 16 },
  btnVoltarVazio: { marginTop: 20, backgroundColor: colors.primary, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20 },
  txtVoltarVazio: { color: '#fff', fontWeight: 'bold' }
});