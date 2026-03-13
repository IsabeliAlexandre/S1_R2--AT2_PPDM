import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, TextInput, TouchableOpacity, Alert, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {

  const [nome, setNome] = useState()
  const [email, setEmail] = useState()
  const [telefone, setTelefone] = useState()
  const [data, setData] = useState()

  const cadastrar = () => {
    if (nome === '' || email === '' || telefone === '' || data === '') {
      Alert.alert("Preencha todos os campos!")
    } else {
      Alert.alert("Cadastro realizado!")
    }
  }

  return (
    <ImageBackground
      source={{url:('https://br.pinterest.com/pin/6614730696541032/')}}

      resizeMode="cover"
      style={styles.fundo}
    >

      <SafeAreaView style={{ flex: 1, alignItems: 'center' }}>

        <ScrollView style={{ width: '100%' }} contentContainerStyle={{ alignItems: 'center', justifyContent:'center', flex:1 }}>
          

          <View style={styles.container}>

            <Text style={styles.titulo}>Cadrastro de Login</Text>

            <Text style={styles.label}>Nome</Text>
            <TextInput
              placeholder="Digite seu nome"
              style={styles.input}
              onChangeText={setNome}
            />

            <Text style={styles.label}>E-mail</Text>
            <TextInput
              placeholder="Digite seu e-mail"
              style={styles.input}
              keyboardType="email-address"
              onChangeText={setEmail}
            />

            <Text style={styles.label}>Telefone</Text>
            <TextInput
              placeholder="Digite seu telefone"
              style={styles.input}
              onChangeText={setTelefone}
            />

            <Text style={styles.label}>Data de nascimento</Text>
            <TextInput
              placeholder="DD/MM/AAAA"
              style={styles.input}
              onChangeText={setData}
            />

            <TouchableOpacity style={styles.botao} onPress={cadastrar}>
              <Text style={styles.textobotao}>Cadastrar</Text>
            </TouchableOpacity>

            <StatusBar style="auto" />

          </View>

        </ScrollView>

      </SafeAreaView>

    </ImageBackground>
  );
}

const styles = StyleSheet.create({

  fundo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  container: {
    width: '95%',
    padding: 70,
    borderWidth: 3,
    borderColor: '#0f5095',
    borderRadius: 20,
    backgroundColor: '#7eb4d5',
    shadowColor: '#02335b',
    elevation: 15,

    alignItems: 'center'
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 25,
    color: '#fff'
  },

  label:{
    width:'95%',
    color:'#fff',
    fontWeight:'bold',
    marginBottom:5
  },

  input: {
    width: '95%',
    backgroundColor: '#e4f4fc',
    borderWidth: 1,
    borderColor: '#0006a8',
    marginBottom: 20,
    padding: 15,
    borderRadius: 5,
  },

  botao: {
    width:'95%',
    backgroundColor: '#b4d2f4',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },

  textobotao: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15
  },

});