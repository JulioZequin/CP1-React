import { useState, useCallback } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { Task, TaskStatus } from '../types/task';

export function useTasks() {
  const ctx = useTaskContext();
  const [activeFilter, setActiveFilter] = useState<TaskStatus | 'todas'>('todas');

  const filteredTasks = ctx.filterByStatus(activeFilter);

  const handleDelete = useCallback(
    async (id: string) => {
      await ctx.deleteTask(id);
    },
    [ctx]
  );

  const handleStatusChange = useCallback(
    async (task: Task, status: TaskStatus) => {
      await ctx.updateTask({ ...task, status });
    },
    [ctx]
  );

  return {
    tasks: filteredTasks,
    allTasks: ctx.tasks,
    isLoading: ctx.isLoading,
    activeFilter,
    setActiveFilter,
    addTask: ctx.addTask,
    updateTask: ctx.updateTask,
    deleteTask: handleDelete,
    changeStatus: handleStatusChange,
    getTaskById: ctx.getTaskById,
  };
}
