import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TaskStatus, TaskPriority } from '../types/task';

interface StatusBadgeProps {
  status?: TaskStatus;
  priority?: TaskPriority;
}

const STATUS_CONFIG: Record<TaskStatus, { label: string; bg: string; text: string }> = {
  pendente: { label: 'Pendente', bg: '#FEF3C7', text: '#D97706' },
  em_andamento: { label: 'Em Andamento', bg: '#DBEAFE', text: '#2563EB' },
  concluida: { label: 'Concluída', bg: '#D1FAE5', text: '#059669' },
};

const PRIORITY_CONFIG: Record<TaskPriority, { label: string; bg: string; text: string }> = {
  baixa: { label: '↓ Baixa', bg: '#F3F4F6', text: '#6B7280' },
  media: { label: '→ Média', bg: '#FEF9C3', text: '#CA8A04' },
  alta: { label: '↑ Alta', bg: '#FEE2E2', text: '#DC2626' },
};

export function StatusBadge({ status, priority }: StatusBadgeProps) {
  if (status) {
    const cfg = STATUS_CONFIG[status];
    return (
      <View style={[styles.badge, { backgroundColor: cfg.bg }]}>
        <Text style={[styles.text, { color: cfg.text }]}>{cfg.label}</Text>
      </View>
    );
  }
  if (priority) {
    const cfg = PRIORITY_CONFIG[priority];
    return (
      <View style={[styles.badge, { backgroundColor: cfg.bg }]}>
        <Text style={[styles.text, { color: cfg.text }]}>{cfg.label}</Text>
      </View>
    );
  }
  return null;
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  text: { fontSize: 12, fontWeight: '600' },
});
