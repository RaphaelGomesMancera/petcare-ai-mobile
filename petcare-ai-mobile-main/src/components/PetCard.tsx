import { StyleSheet, Text, View } from 'react-native';
import { Pet } from '../types/Pet';

type Props = {
  pet: Pet;
};

function gerarRecomendacao(pet: Pet) {
  const idade = Number(pet.idade);

  if (idade >= 7) {
    return 'Recomendado check-up semestral por ser um pet idoso.';
  }

  if (idade <= 1) {
    return 'Atenção ao calendário inicial de vacinas e vermífugo.';
  }

  return 'Manter rotina anual de vacinas e consulta preventiva.';
}

export default function PetCard({ pet }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.nome}>🐾 {pet.nome}</Text>

      <Text style={styles.info}>Espécie: {pet.especie}</Text>
      <Text style={styles.info}>Raça: {pet.raca || 'Não informada'}</Text>
      <Text style={styles.info}>Idade: {pet.idade} anos</Text>
      <Text style={styles.info}>Peso: {pet.peso || 'Não informado'} kg</Text>

      {pet.observacao ? (
        <Text style={styles.observacao}>Obs: {pet.observacao}</Text>
      ) : null}

      <View style={styles.recommendationBox}>
        <Text style={styles.recommendationTitle}>🤖 Recomendação IA</Text>
        <Text style={styles.recommendationText}>{gerarRecomendacao(pet)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
    borderLeftWidth: 5,
    borderLeftColor: '#4F46E5',
  },
  nome: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  info: {
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 4,
  },
  observacao: {
    fontSize: 14,
    color: '#374151',
    marginTop: 8,
    fontStyle: 'italic',
  },
  recommendationBox: {
    backgroundColor: '#EEF2FF',
    padding: 12,
    borderRadius: 12,
    marginTop: 12,
  },
  recommendationTitle: {
    fontWeight: 'bold',
    color: '#4F46E5',
    marginBottom: 4,
  },
  recommendationText: {
    color: '#374151',
    fontSize: 13,
    lineHeight: 18,
  },
});