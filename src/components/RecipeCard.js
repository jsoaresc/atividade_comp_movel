import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';

export default function RecipeCard({ receita, onPress, ehFavorito, onFavoritar }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image 
        source={{ uri: receita.strMealThumb }} 
        style={styles.imagemCard}
        resizeMode="cover"
      />
      
      <TouchableOpacity style={styles.botaoFavorito} onPress={onFavoritar}>
        <Ionicons 
          name={ehFavorito ? "heart" : "heart-outline"} 
          size={28} 
          color={ehFavorito ? "red" : "white"} 
        />
      </TouchableOpacity>

      <View style={styles.infoContainer}>
        <Text style={styles.nomePrato} numberOfLines={2}>
          {receita.strMeal}
        </Text>
        <Text style={styles.cta}>Toque para ver a receita</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: colors.white, 
    borderRadius: 12,
    marginBottom: 16,
    elevation: 3,
    overflow: 'hidden', 
    position: 'relative',
  },
  imagemCard: {
    width: '100%',
    height: 180, 
  },

  botaoFavorito: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 20,
    padding: 6,
    zIndex: 10,
  },

  infoContainer: {
    padding: 16, 
  },
  nomePrato: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text, 
    marginBottom: 4,
  },
  cta: {
    fontSize: 12,
    color: colors.primary, 
    fontWeight: '600',
  },
});