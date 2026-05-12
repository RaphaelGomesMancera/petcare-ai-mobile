import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { historicoMock } from '../data/mockData';

export default function HistoryScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Histórico do Pet</Text>
      <Text style={styles.subtitle}>
        Registros importantes da jornada de saúde do animal.
      </Text>

      {historicoMock.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.cardTitle}>📌 {item.titulo}</Text>
          <Text style={styles.cardText}>{item.descricao}</Text>
        </View>
      ))}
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
  card: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 14,
    marginBottom: 14,
    borderLeftWidth: 5,
    borderLeftColor: '#F59E0B',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 6,
  },
  cardText: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
  },
});