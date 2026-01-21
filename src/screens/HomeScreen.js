import React from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import RecipeCard from '../components/RecipeCard';
import { colors } from '../styles/colors';
import { globalStyles } from '../styles/globalStyles';

export default function HomeScreen({ 
  receitas = [], 
  onBuscar, 
  onSelecionarReceita, 
  textoBusca, 
  setTextoBusca, 
  tipoBusca, 
  setTipoBusca,
  favoritos,
  onToggleFavorito,
  onSurpreendaMe
}) {

  return (
    <View style={styles.container}>
      
      <View style={styles.header}>
        <Text style={[globalStyles.title, {textAlign: 'center', marginBottom: 15}]}>
          SmartChef
        </Text>

        <View style={styles.filterContainer}>
          <TouchableOpacity 
            style={[styles.filterButton, tipoBusca === 'nome' && styles.filterButtonActive]}
            onPress={() => setTipoBusca('nome')}
          >
            <Text style={[styles.filterText, tipoBusca === 'nome' && styles.filterTextActive]}>Por Nome</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.filterButton, tipoBusca === 'ingrediente' && styles.filterButtonActive]}
            onPress={() => setTipoBusca('ingrediente')}
          >
            <Text style={[styles.filterText, tipoBusca === 'ingrediente' && styles.filterTextActive]}>Por Ingrediente</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.searchRow}>
          
          <TouchableOpacity 
            style={styles.btnRandom} 
            onPress={onSurpreendaMe}
            accessibilityLabel="Surpreenda-me com uma receita aleatória"
          >
             <Ionicons name="dice-outline" size={24} color={colors.primary} />
          </TouchableOpacity>

          <View style={styles.inputWrapper}>
            <TextInput 
              style={styles.input}
              placeholder={tipoBusca === 'nome' ? "Ex: Lasagna" : "Ex: Chicken"}
              value={textoBusca} 
              onChangeText={setTextoBusca}
              placeholderTextColor={colors.textLight}
            />
          </View>

          <TouchableOpacity 
            style={styles.btnSearch} 
            onPress={() => onBuscar(textoBusca, tipoBusca)}
          >
             <Ionicons name="search" size={24} color={colors.white} />
          </TouchableOpacity>
        </View>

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
            <Ionicons name="search-outline" size={60} color="#ccc" />
            <Text style={styles.textoVazio}>Nenhuma receita encontrada.</Text>
            
            <TouchableOpacity style={styles.btnLinkRandom} onPress={onSurpreendaMe}>
               <Text style={styles.txtLinkRandom}>Estou sem ideias, surpreenda-me!</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.backgroundList },
  header: { padding: 20, backgroundColor: colors.background, borderBottomWidth: 1, borderBottomColor: colors.border },
  filterContainer: { flexDirection: 'row', marginBottom: 15, justifyContent: 'center' },
  filterButton: { paddingVertical: 8, paddingHorizontal: 20, borderRadius: 20, borderWidth: 1, borderColor: colors.primary, marginHorizontal: 5, backgroundColor: colors.background },
  filterButtonActive: { backgroundColor: colors.primary },
  filterText: { color: colors.primary, fontWeight: 'bold', fontSize: 12 },
  filterTextActive: { color: colors.white },
  
  searchRow: { flexDirection: 'row', width: '100%', alignItems: 'center', justifyContent: 'space-between' },
  
  inputWrapper: { flex: 1, marginHorizontal: 10 },
  
  input: { borderWidth: 1, borderColor: colors.border, padding: 10, borderRadius: 8, backgroundColor: '#f9f9f9', color: colors.text, height: 45 },
  
  btnSearch: { backgroundColor: colors.primary, padding: 10, borderRadius: 8, height: 45, justifyContent: 'center', alignItems: 'center', width: 45 },

  btnRandom: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.primary,
    padding: 10,
    borderRadius: 8,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    width: 45,
  },
  
  btnLinkRandom: { marginTop: 15 },
  txtLinkRandom: { color: colors.primary, fontWeight: 'bold', textDecorationLine: 'underline' },

  listaContainer: { padding: 15, paddingBottom: 40 },
  emptyContainer: { alignItems: 'center', marginTop: 50 },
  textoVazio: { marginTop: 10, textAlign: 'center', color: colors.textLight, fontSize: 16 }
});