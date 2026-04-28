import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Alert, ActivityIndicator,
} from 'react-native';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { TaskStackParamList } from '../../types/navigation';
import { TaskStatus, TaskPriority } from '../../types/task';
import { useTasks } from '../../hooks/useTasks';
import { CustomInput } from '../../components/CustomInput';
import { CustomButton } from '../../components/CustomButton';
import { useTheme } from '../../context/ThemeContext';
import { fetchCategories, Category } from '../../services/api';

type Route = RouteProp<TaskStackParamList, 'TaskForm'>;
type Nav = StackNavigationProp<TaskStackParamList, 'TaskForm'>;

const CATEGORY_ICONS: Record<string, string> = {
  default: '📌',
  smartphones: '📱', laptops: '💻', fragrances: '🌸',
  skincare: '🧴', groceries: '🛒', 'home-decoration': '🏠',
  furniture: '🛋️', tops: '👕', 'womens-dresses': '👗',
  'womens-shoes': '👠', 'mens-shirts': '👔',
};

const STATUSES: { key: TaskStatus; label: string }[] = [
  { key: 'pendente', label: 'Pendente' },
  { key: 'em_andamento', label: 'Em Andamento' },
  { key: 'concluida', label: 'Concluída' },
];

const PRIORITIES: { key: TaskPriority; label: string }[] = [
  { key: 'baixa', label: 'Baixa' },
  { key: 'media', label: 'Média' },
  { key: 'alta', label: 'Alta' },
];

export function TaskFormScreen() {
  const { params } = useRoute<Route>();
  const navigation = useNavigation<Nav>();
  const { getTaskById, addTask, updateTask } = useTasks();
  const { colors } = useTheme();

  const editingTask = params.taskId ? getTaskById(params.taskId) : undefined;
  const isEditing = !!editingTask;

  const [title, setTitle] = useState(editingTask?.title ?? '');
  const [description, setDescription] = useState(editingTask?.description ?? '');
  const [status, setStatus] = useState<TaskStatus>(editingTask?.status ?? 'pendente');
  const [priority, setPriority] = useState<TaskPriority>(editingTask?.priority ?? 'media');
  const [category, setCategory] = useState(editingTask?.category ?? '');
  const [categoryIcon, setCategoryIcon] = useState(editingTask?.categoryIcon ?? '📌');

  const [categories, setCategories] = useState<Category[]>([]);
  const [catLoading, setCatLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<{ title?: string }>({});

  useEffect(() => {
    fetchCategories()
      .then(setCategories)
      .catch(() => {})
      .finally(() => setCatLoading(false));
  }, []);

  const handleCategorySelect = (cat: Category) => {
    setCategory(cat.name);
    setCategoryIcon(CATEGORY_ICONS[cat.slug] ?? '📌');
  };

  const validate = () => {
    if (!title.trim()) {
      setErrors({ title: 'Título é obrigatório.' });
      return false;
    }
    setErrors({});
    return true;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      const data = {
        title: title.trim(),
        description: description.trim(),
        status,
        priority,
        category: category || 'Geral',
        categoryIcon,
      };
      if (isEditing && editingTask) {
        await updateTask({ ...editingTask, ...data });
      } else {
        await addTask(data);
      }
      navigation.goBack();
    } catch {
      Alert.alert('Erro', 'Não foi possível salvar a tarefa.');
    } finally {
      setSaving(false);
    }
  };

  const Chip = ({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) => (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.chip,
        { backgroundColor: active ? colors.primary : colors.surface, borderColor: active ? colors.primary : colors.border },
      ]}
    >
      <Text style={{ color: active ? '#fff' : colors.textSecondary, fontSize: 13, fontWeight: '600' }}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={[styles.flex, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <CustomInput
        label="Título *"
        value={title}
        onChangeText={setTitle}
        placeholder="Ex: Estudar React Native"
        error={errors.title}
      />

      <CustomInput
        label="Descrição"
        value={description}
        onChangeText={setDescription}
        placeholder="Detalhes da tarefa..."
        multiline
        numberOfLines={4}
        style={{ minHeight: 90, textAlignVertical: 'top' }}
      />

      <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>STATUS</Text>
      <View style={styles.chips}>
        {STATUSES.map((s) => (
          <Chip key={s.key} label={s.label} active={status === s.key} onPress={() => setStatus(s.key)} />
        ))}
      </View>

      <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>PRIORIDADE</Text>
      <View style={styles.chips}>
        {PRIORITIES.map((p) => (
          <Chip key={p.key} label={p.label} active={priority === p.key} onPress={() => setPriority(p.key)} />
        ))}
      </View>

      <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>CATEGORIA</Text>
      {catLoading ? (
        <ActivityIndicator color={colors.primary} style={{ marginBottom: 16 }} />
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
          <View style={styles.chips}>
            {categories.map((cat) => (
              <Chip
                key={cat.id}
                label={`${CATEGORY_ICONS[cat.slug] ?? '📌'} ${cat.name}`}
                active={category === cat.name}
                onPress={() => handleCategorySelect(cat)}
              />
            ))}
          </View>
        </ScrollView>
      )}

      <CustomButton
        label={saving ? 'Salvando...' : isEditing ? 'Salvar Alterações' : 'Criar Tarefa'}
        onPress={handleSave}
        loading={saving}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
  sectionLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 0.8, marginBottom: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5 },
});
