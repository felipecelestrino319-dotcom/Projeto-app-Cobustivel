import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ResultCard({ resultado, por }) {

  return (

    <View style={styles.card}>

      <Text style={styles.texto1}>
        Abasteça com: {resultado}
      </Text>

      <Text style={styles.texto2}>
            {resultado === 'Etanol'
                ? `O etanol está custando ${por}% da gasolina.`
                : `A gasolina é mais vantajosa porque o etanol está custando ${por}% da gasolina.`
            }
        </Text>

    </View>

  );
}

const styles = StyleSheet.create({

  card: {
  marginTop: 20,
  backgroundColor: '#f3f3f3',
  padding: 10,
  width: '90%',
  borderRadius: 10,
  alignItems: 'center',
  borderWidth: 3,
  borderColor: '#2f00ff',
},

  texto1: {
    fontSize: 14,
    marginBottom: 20,
    marginRight: 150,
    color: '#2f00ff',
  },

  texto2: {
    fontSize: 14,
    marginBottom: 20,
    color: '#2f00ff',
  },
});