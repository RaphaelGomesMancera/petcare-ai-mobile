import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function AIScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>IA PetCare</Text>
      <Text style={styles.subtitle}>
        Recomendações inteligentes baseadas no perfil do pet.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🐶 Check-up recomendado</Text>
        <Text style={styles.cardText}>
          Seu pet está chegando em uma fase onde consultas preventivas são importantes.
          Recomendamos agendar um check-up nos próximos 30 dias.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>💉 Atenção às vacinas</Text>
        <Text style={styles.cardText}>
          A IA identificou que vacinas anuais devem ser verificadas para manter o pet protegido.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🥣 Bem-estar</Text>
        <Text style={styles.cardText}>
          Mantenha uma rotina equilibrada de alimentação, hidratação e atividade física.
        </Text>
      </View>

      <View style={styles.alertCard}>
        <Text style={styles.alertTitle}>⚠️ Alerta simulado de saúde</Text>
        <Text style={styles.cardText}>
          Sensor IoT detectou baixa atividade nas últimas horas. Observe o comportamento do pet.
        </Text>
      </View>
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
    borderLeftColor: '#4F46E5',
  },
  alertCard: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 14,
    marginBottom: 14,
    borderLeftWidth: 5,
    borderLeftColor: '#EF4444',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 6,
  },
  alertTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#EF4444',
    marginBottom: 6,
  },
  cardText: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
  },
});