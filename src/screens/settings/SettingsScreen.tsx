import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  Switch, TouchableOpacity,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { TreatmentPreference } from '../../types/user';

const TREATMENTS: TreatmentPreference[] = ['Sr.', 'Sra.', 'Srta.'];

export function SettingsScreen() {
  const { user, updateTreatment } = useAuth();
  const { theme, colors, toggleTheme } = useTheme();

  return (
    <ScrollView style={[styles.flex, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      {/* Profile Card */}
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>👤 Perfil</Text>
        <View style={styles.row}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>Nome</Text>
          <Text style={[styles.value, { color: colors.text }]}>{user?.name}</Text>
        </View>
        <View style={styles.row}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>Usuário</Text>
          <Text style={[styles.value, { color: colors.text }]}>@{user?.username}</Text>
        </View>
        <View style={styles.row}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>Perfil</Text>
          <View style={[styles.roleBadge, { backgroundColor: user?.role === 'admin' ? '#FEF3C7' : '#D1FAE5' }]}>
            <Text style={{ color: user?.role === 'admin' ? '#D97706' : '#059669', fontWeight: '700', fontSize: 13 }}>
              {user?.role?.toUpperCase()}
            </Text>
          </View>
        </View>
      </View>

      {/* Treatment Preference */}
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>🎩 Preferência de Tratamento</Text>
        <View style={styles.chipRow}>
          {TREATMENTS.map((t) => (
            <TouchableOpacity
              key={t}
              onPress={() => updateTreatment(t)}
              style={[
                styles.chip,
                {
                  backgroundColor: user?.treatmentPreference === t ? colors.primary : colors.surface,
                  borderColor: user?.treatmentPreference === t ? colors.primary : colors.border,
                },
              ]}
            >
              <Text style={{ color: user?.treatmentPreference === t ? '#fff' : colors.textSecondary, fontWeight: '600' }}>
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Theme Toggle */}
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>🎨 Aparência</Text>
        <View style={styles.row}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>
            {theme === 'dark' ? '🌙 Tema Escuro' : '☀️ Tema Claro'}
          </Text>
          <Switch
            value={theme === 'dark'}
            onValueChange={toggleTheme}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor="#fff"
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
  card: { borderRadius: 16, padding: 20, borderWidth: 1.5, marginBottom: 16 },
  cardTitle: { fontSize: 16, fontWeight: '700', marginBottom: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  label: { fontSize: 14 },
  value: { fontSize: 14, fontWeight: '600' },
  roleBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  chipRow: { flexDirection: 'row', gap: 10 },
  chip: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 20, borderWidth: 1.5 },
});
