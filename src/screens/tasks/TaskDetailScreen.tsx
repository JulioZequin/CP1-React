import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, ActivityIndicator,
} from 'react-native';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { TaskStackParamList } from '../../types/navigation';
import { Task } from '../../types/task';
import { useTasks } from '../../hooks/useTasks';
import { StatusBadge } from '../../components/StatusBadge';
import { CustomButton } from '../../components/CustomButton';
import { formatDate } from '../../utils/formatDate';
import { useTheme } from '../../context/ThemeContext';

type Route = RouteProp<TaskStackParamList, 'TaskDetail'>;
type Nav = StackNavigationProp<TaskStackParamList, 'TaskDetail'>;

export function TaskDetailScreen() {
  const { params } = useRoute<Route>();
  const navigation = useNavigation<Nav>();
  const { getTaskById, deleteTask } = useTasks();
  const { colors } = useTheme();

  const [task, setTask] = useState<Task | undefined>(undefined);
  const [deleting, setDeleting] = useState(false);
  const [confirmando, setConfirmando] = useState(false);

  useEffect(() => {
    const found = getTaskById(params.taskId);
    if (found) setTask(found);
  }, [params.taskId]);

  if (deleting) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator color={colors.primary} size="large" />
        <Text style={{ color: colors.textSecondary, marginTop: 12 }}>Excluindo...</Text>
      </View>
    );
  }

  if (!task) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.textSecondary }}>Tarefa não encontrada.</Text>
      </View>
    );
  }

  const handleDelete = async () => {
    setDeleting(true);
    await deleteTask(task.id);
    navigation.goBack();
  };

  return (
    <ScrollView style={[styles.flex, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={styles.icon}>{task.categoryIcon}</Text>
        <Text style={[styles.title, { color: colors.text }]}>{task.title}</Text>

        <View style={styles.badges}>
          <StatusBadge status={task.status} />
          <StatusBadge priority={task.priority} />
        </View>

        <Text style={[styles.category, { color: colors.textSecondary }]}>{task.category}</Text>

        {task.description ? (
          <>
            <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>DESCRIÇÃO</Text>
            <Text style={[styles.desc, { color: colors.text }]}>{task.description}</Text>
          </>
        ) : null}

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <View style={styles.row}>
          <Text style={[styles.metaLabel, { color: colors.textSecondary }]}>Criado em</Text>
          <Text style={[styles.metaValue, { color: colors.text }]}>{formatDate(task.createdAt)}</Text>
        </View>
        <View style={styles.row}>
          <Text style={[styles.metaLabel, { color: colors.textSecondary }]}>Atualizado em</Text>
          <Text style={[styles.metaValue, { color: colors.text }]}>{formatDate(task.updatedAt)}</Text>
        </View>
      </View>

      <CustomButton
        label="✏️  Editar Tarefa"
        onPress={() => navigation.navigate('TaskForm', { taskId: task.id })}
        style={styles.btn}
      />

      {!confirmando ? (
        <CustomButton
          label="🗑️  Excluir Tarefa"
          onPress={() => setConfirmando(true)}
          variant="danger"
          style={styles.btn}
        />
      ) : (
        <View style={[styles.confirmBox, { backgroundColor: '#FEE2E2', borderColor: '#F87171' }]}>
          <Text style={styles.confirmText}>Tem certeza que deseja excluir esta tarefa?</Text>
          <View style={styles.confirmBtns}>
            <CustomButton
              label="Cancelar"
              onPress={() => setConfirmando(false)}
              variant="secondary"
              style={styles.confirmBtn}
            />
            <CustomButton
              label="Excluir"
              onPress={handleDelete}
              variant="danger"
              style={styles.confirmBtn}
            />
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { padding: 16, paddingBottom: 40 },
  card: { borderRadius: 20, padding: 24, borderWidth: 1.5, marginBottom: 16 },
  icon: { fontSize: 48, marginBottom: 12 },
  title: { fontSize: 22, fontWeight: '800', marginBottom: 12 },
  badges: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  category: { fontSize: 14, marginBottom: 16, fontWeight: '500' },
  sectionLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 0.8, marginBottom: 6 },
  desc: { fontSize: 15, lineHeight: 22, marginBottom: 16 },
  divider: { height: 1, marginVertical: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  metaLabel: { fontSize: 13 },
  metaValue: { fontSize: 13, fontWeight: '600' },
  btn: { marginBottom: 12 },
  confirmBox: { borderRadius: 16, padding: 20, borderWidth: 1.5, marginBottom: 12 },
  confirmText: { fontSize: 15, fontWeight: '600', color: '#DC2626', marginBottom: 16, textAlign: 'center' },
  confirmBtns: { flexDirection: 'row', gap: 10 },
  confirmBtn: { flex: 1 },
});