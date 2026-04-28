import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Task } from '../types/task';
import { StatusBadge } from './StatusBadge';
import { formatDateShort } from '../utils/formatDate';
import { useTheme } from '../context/ThemeContext';

interface TaskCardProps {
  task: Task;
  onPress: () => void;
}

export function TaskCard({ task, onPress }: TaskCardProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
    >
      <View style={styles.topRow}>
        <Text style={styles.icon}>{task.categoryIcon}</Text>
        <View style={styles.badges}>
          <StatusBadge status={task.status} />
          <StatusBadge priority={task.priority} />
        </View>
      </View>

      <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>{task.title}</Text>
      {task.description ? (
        <Text style={[styles.desc, { color: colors.textSecondary }]} numberOfLines={2}>
          {task.description}
        </Text>
      ) : null}

      <View style={styles.footer}>
        <Text style={[styles.category, { color: colors.textSecondary }]}>{task.category}</Text>
        <Text style={[styles.date, { color: colors.textSecondary }]}>
          {formatDateShort(task.updatedAt)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderWidth: 1.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  icon: { fontSize: 28 },
  badges: { flexDirection: 'row', gap: 6 },
  title: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  desc: { fontSize: 13, lineHeight: 18, marginBottom: 10 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  category: { fontSize: 12, fontWeight: '500' },
  date: { fontSize: 11 },
});
