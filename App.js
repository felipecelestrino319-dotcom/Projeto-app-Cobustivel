import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, Image } from 'react-native';
import { useState } from 'react';
import ResultCard from './src/componentes/ResultCard';

export default function App() {
  const [Gaso, setGa] = useState('');
  const [Eta, setEta] = useState('');
  const [resultado, setResultado] = useState('');
  const [van, setVan] = useState(0);
  const [por, setPor] = useState(0);

  function calcularVantagem() {
    const van = Number(Eta) / Number(Gaso);
    setVan(van);

    if (van < 0.7) {
    setResultado('Etanol');
  } else{
    setResultado('Gasolina');
  }

  const por = van * 100;
  setPor(por)
  }

  return (
    <View style={styles.container}>

      <Text style={styles.texto}>
        Álcool ou Gasolina?
      </Text>

      <Image
        source={{
          uri: 'https://media.istockphoto.com/id/2187791077/pt/foto/gas-station-at-dusk-with-cars-refueling.jpg?s=612x612&w=0&k=20&c=xrbn3TbHWZLp85x6jd531muYUFX0yrcxm2ryh-3MILk='
        }}
        style={styles.imagem}
      />

      <TextInput
        style={styles.input}
        placeholder='Preço do Etanol (R$):'
        placeholderTextColor='#2f00ff'
        onChangeText={setEta}
        value={Eta}
        keyboardType='numeric'
      />

      <TextInput
        style={styles.input}
        placeholder='Preço da Gasolina (R$): '
        placeholderTextColor='#2f00ff'
        onChangeText={setGa}
        value={Gaso}
        keyboardType='numeric'
      />

      <Button
        title ='VERIFICAR VANTAGEM'
        onPress={calcularVantagem}
        color={'#2f00ff'}
      />

      <ResultCard
        resultado = {resultado}
        por = {por.toFixed(1)}   
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },

  input: {
    borderWidth: 1,
    borderColor: '#2f00ff',
    width: '90%',
    height: 40,
    margin: 10,
    padding: 5,
    borderRadius: 5,
  },

  texto: {
    fontSize: 24,
    marginBottom: 20,
    color: '#2f00ff',
  },

  imagem: {
    width: 210,
    height: 100,
    marginBottom: 15,
  },
});