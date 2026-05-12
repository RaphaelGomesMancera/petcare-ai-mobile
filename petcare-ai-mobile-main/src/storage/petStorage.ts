import AsyncStorage from '@react-native-async-storage/async-storage';
import { Pet } from '../types/Pet';

const PETS_KEY = '@petcare:pets';

export async function salvarPet(pet: Pet) {
  const dados = await AsyncStorage.getItem(PETS_KEY);

  const petsSalvos: Pet[] = dados ? JSON.parse(dados) : [];

  const novaLista = [...petsSalvos, pet];

  await AsyncStorage.setItem(PETS_KEY, JSON.stringify(novaLista));
}

export async function buscarPets(): Promise<Pet[]> {
  const dados = await AsyncStorage.getItem(PETS_KEY);

  if (!dados) {
    return [];
  }

  return JSON.parse(dados);
}

export async function limparPets() {
  await AsyncStorage.removeItem(PETS_KEY);
}