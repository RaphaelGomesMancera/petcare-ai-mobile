import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { cuidadosMock } from '../data/mockData';

export default function AgendaScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Agenda de Cuidados</Text>
      <Text style={styles.subtitle}>
        Lembretes preventivos para vacinas, consultas, medicamentos e check-ups.
      </Text>

      {cuidadosMock.map((item) => (
        <View key={item.id} style={styles.card}>
          <View style={styles.topRow}>
            <Text style={styles.date}>{item.data}</Text>
            <Text style={styles.tag}>{item.tipo}</Text>
          </View>

          <Text style={styles.cardTitle}>{item.titulo}</Text>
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
    borderLeftColor: '#10B981',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  date: {
    color: '#10B981',
    fontWeight: 'bold',
  },
  tag: {
    backgroundColor: '#DCFCE7',
    color: '#166534',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    fontSize: 12,
    fontWeight: 'bold',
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