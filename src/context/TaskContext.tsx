import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Task, TaskStatus } from '../types/task';
import * as taskStorage from '../services/taskStorage';
import { generateId } from '../utils/generateId';

interface TaskContextData {
  tasks: Task[];
  isLoading: boolean;
  addTask: (data: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateTask: (task: Task) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  getTaskById: (id: string) => Task | undefined;
  filterByStatus: (status: TaskStatus | 'todas') => Task[];
}

const TaskContext = createContext<TaskContextData>({} as TaskContextData);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    taskStorage.loadTasks().then((loaded) => {
      setTasks(loaded);
      setIsLoading(false);
    });
  }, []);

  const addTask = async (data: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    const newTask: Task = { ...data, id: generateId(), createdAt: now, updatedAt: now };
    const updated = await taskStorage.addTask(newTask);
    setTasks(updated);
  };

  const updateTask = async (task: Task) => {
    const updated: Task = { ...task, updatedAt: new Date().toISOString() };
    const all = await taskStorage.updateTask(updated);
    setTasks(all);
  };

  const deleteTask = async (id: string) => {
    const all = await taskStorage.deleteTask(id);
    setTasks(all);
  };

  const getTaskById = (id: string) => tasks.find((t) => t.id === id);

  const filterByStatus = (status: TaskStatus | 'todas') =>
    status === 'todas' ? tasks : tasks.filter((t) => t.status === status);

  return (
    <TaskContext.Provider
      value={{ tasks, isLoading, addTask, updateTask, deleteTask, getTaskById, filterByStatus }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext() {
  return useContext(TaskContext);
}
