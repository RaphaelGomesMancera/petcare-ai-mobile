import { useCallback, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import PetCard from '../components/PetCard';
import { buscarPets, limparPets } from '../storage/petStorage';
import { Pet } from '../types/Pet';

export default function HomeScreen({ navigation }: any) {
  const [pets, setPets] = useState<Pet[]>([]);

  async function carregarPets() {
    const lista = await buscarPets();
    setPets(lista);
  }

  async function apagarPets() {
    await limparPets();
    setPets([]);
  }

  useFocusEffect(
    useCallback(() => {
      carregarPets();
    }, [])
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Olá, tutor 👋</Text>
        <Text style={styles.heroText}>
          Acompanhe a saúde do seu pet de forma contínua, preventiva e inteligente.
        </Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{pets.length}</Text>
          <Text style={styles.statLabel}>Pets</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>3</Text>
          <Text style={styles.statLabel}>Cuidados</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>1</Text>
          <Text style={styles.statLabel}>Alerta IA</Text>
        </View>
      </View>

      <View style={styles.aiCard}>
        <Text style={styles.aiTitle}>🤖 Recomendação inteligente</Text>
        <Text style={styles.aiText}>
          A IA identificou que seu pet pode precisar de um check-up preventivo nos próximos dias.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('CadastroPet')}
      >
        <Text style={styles.buttonText}>Cadastrar Pet</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.deleteButton} onPress={apagarPets}>
        <Text style={styles.deleteButtonText}>Limpar Pets</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Meus Pets</Text>

      {pets.length === 0 ? (
        <Text style={styles.emptyText}>Nenhum pet cadastrado ainda.</Text>
      ) : (
        pets.map((pet) => <PetCard key={pet.id} pet={pet} />)
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F3F4F6',
  },
  hero: {
    backgroundColor: '#4F46E5',
    padding: 22,
    borderRadius: 18,
    marginTop: 16,
    marginBottom: 18,
  },
  heroTitle: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  heroText: {
    color: '#E0E7FF',
    fontSize: 15,
    lineHeight: 22,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4F46E5',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  aiCard: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 16,
    borderLeftWidth: 5,
    borderLeftColor: '#4F46E5',
    marginBottom: 16,
  },
  aiTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  aiText: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#4F46E5',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
  },
  deleteButton: {
    backgroundColor: '#EF4444',
    padding: 14,
    borderRadius: 14,
    marginBottom: 22,
  },
  deleteButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
  },
  emptyText: {
    color: '#6B7280',
    fontSize: 15,
    marginBottom: 30,
  },
});