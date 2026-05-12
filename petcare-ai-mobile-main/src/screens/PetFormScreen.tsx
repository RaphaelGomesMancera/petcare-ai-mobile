import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View, ScrollView } from 'react-native';
import { salvarPet } from '../storage/petStorage';

export default function PetFormScreen({ navigation }: any) {
  const [nome, setNome] = useState('');
  const [especie, setEspecie] = useState('');
  const [raca, setRaca] = useState('');
  const [idade, setIdade] = useState('');
  const [peso, setPeso] = useState('');
  const [observacao, setObservacao] = useState('');

  async function cadastrarPet() {
    if (!nome || !especie || !idade) {
      Alert.alert('Atenção', 'Preencha nome, espécie e idade.');
      return;
    }

    const novoPet = {
      id: String(Date.now()),
      nome,
      especie,
      raca,
      idade,
      peso,
      observacao,
    };

    await salvarPet(novoPet);

    Alert.alert('Sucesso', 'Pet cadastrado com sucesso!');

    setNome('');
    setEspecie('');
    setRaca('');
    setIdade('');
    setPeso('');
    setObservacao('');

    navigation.goBack();
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Cadastrar Pet</Text>
      <Text style={styles.subtitle}>
        Preencha os dados para gerar cuidados personalizados.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nome do pet"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="Espécie ex: cachorro, gato"
        value={especie}
        onChangeText={setEspecie}
      />

      <TextInput
        style={styles.input}
        placeholder="Raça"
        value={raca}
        onChangeText={setRaca}
      />

      <TextInput
        style={styles.input}
        placeholder="Idade"
        value={idade}
        onChangeText={setIdade}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Peso em kg"
        value={peso}
        onChangeText={setPeso}
        keyboardType="numeric"
      />

      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Observações de saúde"
        value={observacao}
        onChangeText={setObservacao}
        multiline
      />

      <TouchableOpacity style={styles.button} onPress={cadastrarPet}>
        <Text style={styles.buttonText}>Salvar Pet</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#F3F4F6',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4F46E5',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 15,
    color: '#6B7280',
    marginBottom: 24,
  },
  input: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 12,
    marginBottom: 14,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#4F46E5',
    padding: 16,
    borderRadius: 14,
    marginTop: 10,
    marginBottom: 40,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});