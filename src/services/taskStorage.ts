import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types/task';

const TASKS_KEY = '@taskflow:tasks';

export async function loadTasks(): Promise<Task[]> {
  try {
    const data = await AsyncStorage.getItem(TASKS_KEY);
    return data ? (JSON.parse(data) as Task[]) : [];
  } catch {
    return [];
  }
}

export async function saveTasks(tasks: Task[]): Promise<void> {
  await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

export async function addTask(task: Task): Promise<Task[]> {
  const tasks = await loadTasks();
  const updated = [...tasks, task];
  await saveTasks(updated);
  return updated;
}

export async function updateTask(task: Task): Promise<Task[]> {
  const tasks = await loadTasks();
  const updated = tasks.map((t) => (t.id === task.id ? task : t));
  await saveTasks(updated);
  return updated;
}

export async function deleteTask(id: string): Promise<Task[]> {
  const tasks = await loadTasks();
  const updated = tasks.filter((t) => t.id !== id);
  await saveTasks(updated);
  return updated;
}
