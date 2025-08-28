import { StatusBar } from 'expo-status-bar';
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [nome, setNome] = useState('');
  const [nomeSalvo, setNomeSalvo] = useState('');

  useEffect(() => {
    async function buscarNome() {
      const nomeGuardado = await AsyncStorage.getItem('nomeUsuario');
      if (nomeGuardado) {
        setNomeSalvo(nomeGuardado);
      }
    }
    buscarNome();
  }, []);
  

      const salvarNome = async () => {
        if (nome === '') {
          alert('Digite um nome antes de salvar.');
          return;
        }
        await AsyncStorage.setItem('nomeUsuario', nome);
        setNomeSalvo(nome);
        setNome('');
        alert('Nome salvo com sucesso!');
      };
      return (
        <View style={styles.container}>
          <StatusBar barStyle="dark-content" backgroundColor="#fff" />
          <Text style={styles.titulo}>Meu Primeiro App! 📱</Text>
          {/* Mostra o nome salvo */}
          <Text style={styles.texto}>
            {nomeSalvo ? `Olá, ${nomeSalvo}!` : 'Nenhum nome salvo.'}
          </Text>
          {/* Campo para digitar */}
          <TextInput
            style={styles.input}
            placeholder="Digite seu nome"
            value={nome}
            onChangeText={setNome}
          />
          {/* Botão para salvar */}
          <Button title="Salvar Nome" onPress={salvarNome} />
        </View>
      );
    }
    
    const styles = StyleSheet.create({
      container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
      },
      titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
      },
      texto: {
        fontSize: 18,
        marginBottom: 20,
        textAlign: 'center',
      },
      input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 20,
        borderRadius: 5,
      },
    });
    