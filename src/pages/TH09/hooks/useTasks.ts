import { useState, useEffect, useCallback } from 'react';

export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string;
  priority: ' Cao' | 'Trung bình' | 'Thấp';
  tag: string;
  status: 'todo' | 'in-progress' | 'completed';
}

const STORAGE_KEY = 'th09_tasks';

const getInitialTasks = (): Task[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return [];
    }
  }
  return [
    {
      id: '1',
      title: 'Thiết kế UI',
      description: 'Thiết kế giao diện người dùng',
      deadline: '2026-05-10',
      priority: ' Cao',
      tag: 'Design',
      status: 'todo',
    },
    {
      id: '2',
      title: 'Phát triển API',
      description: 'Phát triển REST API',
      deadline: '2026-05-08',
      priority: ' Cao',
      tag: 'Backend',
      status: 'in-progress',
    },
    {
      id: '3',
      title: 'Viết unit test',
      description: 'Viết test cho các module',
      deadline: '2026-05-05',
      priority: 'Thấp',
      tag: 'Testing',
      status: 'completed',
    },
  ];
};

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>(getInitialTasks);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = useCallback((task: Omit<Task, 'id' | 'status'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      status: 'todo',
    };
    setTasks((prev) => [...prev, newTask]);
  }, []);

  const updateTask = useCallback((id: string, updates: Partial<Omit<Task, 'id'>>) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const moveTask = useCallback((id: string, newStatus: Task['status']) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status: newStatus } : task))
    );
  }, []);

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
  };
};