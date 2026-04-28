import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  ActivityIndicator, TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useTasks } from '../../hooks/useTasks';
import { fetchMotivationalQuote, QuoteResponse } from '../../services/api';
import { TabParamList } from '../../types/navigation';

type HomeNav = BottomTabNavigationProp<TabParamList, 'Home'>;

export function HomeScreen() {
  const { user } = useAuth();
  const { colors } = useTheme();
  const { allTasks } = useTasks();
  const navigation = useNavigation<HomeNav>();

  const [quote, setQuote] = useState<QuoteResponse | null>(null);
  const [quoteLoading, setQuoteLoading] = useState(true);
  const [quoteError, setQuoteError] = useState('');

  useEffect(() => {
    fetchMotivationalQuote()
      .then(setQuote)
      .catch(() => setQuoteError('Não foi possível carregar a frase.'))
      .finally(() => setQuoteLoading(false));
  }, []);

  const pendentes = allTasks.filter((t) => t.status === 'pendente').length;
  const andamento = allTasks.filter((t) => t.status === 'em_andamento').length;
  const concluidas = allTasks.filter((t) => t.status === 'concluida').length;

  const greeting = user?.treatmentPreference
    ? `${user.treatmentPreference} ${user.name}`
    : user?.name ?? 'Usuário';

  return (
    <ScrollView style={[styles.flex, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <View style={[styles.welcomeCard, { backgroundColor: colors.primary }]}>
        <Text style={styles.welcomeText}>Bem-vindo(a),</Text>
        <Text style={styles.userName}>{greeting} 👋</Text>
        <Text style={styles.roleText}>Perfil: {user?.role}</Text>
      </View>

      <Text style={[styles.sectionTitle, { color: colors.text }]}>Resumo das Tarefas</Text>
      <View style={styles.statsRow}>
        {[
          { label: 'Pendentes', count: pendentes, color: '#F59E0B' },
          { label: 'Andamento', count: andamento, color: '#3B82F6' },
          { label: 'Concluídas', count: concluidas, color: '#10B981' },
        ].map((s) => (
          <View key={s.label} style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.statCount, { color: s.color }]}>{s.count}</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>{s.label}</Text>
          </View>
        ))}
      </View>

      <Text style={[styles.sectionTitle, { color: colors.text }]}>💡 Frase do Dia</Text>
      <View style={[styles.quoteCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        {quoteLoading ? (
          <ActivityIndicator color={colors.primary} />
        ) : quoteError ? (
          <Text style={{ color: colors.error }}>{quoteError}</Text>
        ) : (
          <>
            <Text style={[styles.quoteText, { color: colors.text }]}>"{quote?.quote}"</Text>
            <Text style={[styles.quoteAuthor, { color: colors.textSecondary }]}>— {quote?.author}</Text>
          </>
        )}
      </View>

      <TouchableOpacity
        style={[styles.ctaBtn, { backgroundColor: colors.primary }]}
        onPress={() => navigation.navigate('Tasks')}
        activeOpacity={0.85}
      >
        <Text style={styles.ctaText}>Ver Minhas Tarefas →</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
  welcomeCard: { borderRadius: 20, padding: 24, marginBottom: 24 },
  welcomeText: { color: 'rgba(255,255,255,0.8)', fontSize: 15 },
  userName: { color: '#fff', fontSize: 24, fontWeight: '800', marginVertical: 4 },
  roleText: { color: 'rgba(255,255,255,0.7)', fontSize: 13, textTransform: 'capitalize' },
  sectionTitle: { fontSize: 17, fontWeight: '700', marginBottom: 12 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  statCard: { flex: 1, borderRadius: 14, padding: 16, alignItems: 'center', borderWidth: 1.5 },
  statCount: { fontSize: 28, fontWeight: '800' },
  statLabel: { fontSize: 12, marginTop: 2, fontWeight: '500' },
  quoteCard: { borderRadius: 16, padding: 20, marginBottom: 24, borderWidth: 1.5 },
  quoteText: { fontSize: 15, fontStyle: 'italic', lineHeight: 22, marginBottom: 10 },
  quoteAuthor: { fontSize: 13, fontWeight: '600', textAlign: 'right' },
  ctaBtn: { borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  ctaText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
