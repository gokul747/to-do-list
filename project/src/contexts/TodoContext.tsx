import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
  category: string;
  tags: string[];
  deadline?: string;
  createdAt: string;
  userId: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

interface TodoContextType {
  todos: Todo[];
  categories: Category[];
  addTodo: (todo: Omit<Todo, 'id' | 'createdAt' | 'userId'>) => void;
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  addCategory: (name: string, color: string) => void;
  deleteCategory: (id: string) => void;
  getStats: () => {
    total: number;
    completed: number;
    overdue: number;
    today: number;
    thisWeek: number;
  };
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const useTodos = () => {
  const context = useContext(TodoContext);
  if (context === undefined) {
    throw new Error('useTodos must be used within a TodoProvider');
  }
  return context;
};

const defaultCategories: Category[] = [
  { id: '1', name: 'Work', color: '#3B82F6' },
  { id: '2', name: 'Personal', color: '#10B981' },
  { id: '3', name: 'Shopping', color: '#F59E0B' },
  { id: '4', name: 'Health', color: '#EF4444' },
];

export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [categories, setCategories] = useState<Category[]>(defaultCategories);

  useEffect(() => {
    if (user) {
      // Load user's todos from localStorage
      const storedTodos = localStorage.getItem(`todos_${user.id}`);
      if (storedTodos) {
        setTodos(JSON.parse(storedTodos));
      } else {
        // Initialize with some sample data
        const sampleTodos: Todo[] = [
          {
            id: '1',
            title: 'Complete project presentation',
            description: 'Prepare slides for the quarterly review meeting',
            completed: false,
            priority: 'high',
            category: 'Work',
            tags: ['presentation', 'meeting'],
            deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            createdAt: new Date().toISOString(),
            userId: user.id
          },
          {
            id: '2',
            title: 'Buy groceries',
            description: 'Milk, bread, eggs, vegetables',
            completed: false,
            priority: 'medium',
            category: 'Shopping',
            tags: ['groceries', 'weekly'],
            deadline: new Date().toISOString().split('T')[0],
            createdAt: new Date().toISOString(),
            userId: user.id
          },
          {
            id: '3',
            title: 'Exercise routine',
            description: '30 minutes cardio + strength training',
            completed: true,
            priority: 'high',
            category: 'Health',
            tags: ['fitness', 'daily'],
            createdAt: new Date().toISOString(),
            userId: user.id
          }
        ];
        setTodos(sampleTodos);
        localStorage.setItem(`todos_${user.id}`, JSON.stringify(sampleTodos));
      }

      const storedCategories = localStorage.getItem(`categories_${user.id}`);
      if (storedCategories) {
        setCategories(JSON.parse(storedCategories));
      }
    }
  }, [user]);

  const saveTodos = (newTodos: Todo[]) => {
    if (user) {
      localStorage.setItem(`todos_${user.id}`, JSON.stringify(newTodos));
    }
  };

  const saveCategories = (newCategories: Category[]) => {
    if (user) {
      localStorage.setItem(`categories_${user.id}`, JSON.stringify(newCategories));
    }
  };

  const addTodo = (todoData: Omit<Todo, 'id' | 'createdAt' | 'userId'>) => {
    if (!user) return;
    
    const newTodo: Todo = {
      ...todoData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      userId: user.id
    };
    
    const newTodos = [...todos, newTodo];
    setTodos(newTodos);
    saveTodos(newTodos);
  };

  const updateTodo = (id: string, updates: Partial<Todo>) => {
    const newTodos = todos.map(todo =>
      todo.id === id ? { ...todo, ...updates } : todo
    );
    setTodos(newTodos);
    saveTodos(newTodos);
  };

  const deleteTodo = (id: string) => {
    const newTodos = todos.filter(todo => todo.id !== id);
    setTodos(newTodos);
    saveTodos(newTodos);
  };

  const toggleTodo = (id: string) => {
    const newTodos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(newTodos);
    saveTodos(newTodos);
  };

  const addCategory = (name: string, color: string) => {
    const newCategory: Category = {
      id: Date.now().toString(),
      name,
      color
    };
    const newCategories = [...categories, newCategory];
    setCategories(newCategories);
    saveCategories(newCategories);
  };

  const deleteCategory = (id: string) => {
    const newCategories = categories.filter(cat => cat.id !== id);
    setCategories(newCategories);
    saveCategories(newCategories);
  };

  const getStats = () => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const weekStart = new Date(now.setDate(now.getDate() - now.getDay()));
    
    return {
      total: todos.length,
      completed: todos.filter(todo => todo.completed).length,
      overdue: todos.filter(todo => 
        todo.deadline && todo.deadline < today && !todo.completed
      ).length,
      today: todos.filter(todo => todo.deadline === today).length,
      thisWeek: todos.filter(todo => {
        if (!todo.deadline) return false;
        const todoDate = new Date(todo.deadline);
        return todoDate >= weekStart && todoDate <= new Date();
      }).length
    };
  };

  const value = {
    todos,
    categories,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    addCategory,
    deleteCategory,
    getStats
  };

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  );
};