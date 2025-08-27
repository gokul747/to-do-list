import React, { useState } from 'react';
import { Todo, useTodos } from '../../contexts/TodoContext';
import { Check, Clock, Edit2, Trash2, Tag } from 'lucide-react';

interface TaskItemProps {
  todo: Todo;
  onEdit: (todo: Todo) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({ todo, onEdit }) => {
  const { toggleTodo, deleteTodo } = useTodos();
  const [isHovered, setIsHovered] = useState(false);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500 bg-red-50 dark:bg-red-900/10';
      case 'medium':
        return 'border-l-yellow-500 bg-yellow-50 dark:bg-yellow-900/10';
      case 'low':
        return 'border-l-green-500 bg-green-50 dark:bg-green-900/10';
      default:
        return 'border-l-gray-300 bg-white dark:bg-gray-800';
    }
  };

  const getPriorityBadgeColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300';
      case 'medium':
        return 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-300';
      case 'low':
        return 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300';
    }
  };

  const isOverdue = todo.deadline && new Date(todo.deadline) < new Date() && !todo.completed;

  return (
    <div
      className={`border-l-4 rounded-lg shadow-sm transition-all duration-200 hover:shadow-md ${getPriorityColor(todo.priority)} ${
        todo.completed ? 'opacity-75' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1">
            <button
              onClick={() => toggleTodo(todo.id)}
              className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center transition duration-200 ${
                todo.completed
                  ? 'bg-green-500 border-green-500 text-white'
                  : 'border-gray-300 dark:border-gray-600 hover:border-green-500 dark:hover:border-green-400'
              }`}
            >
              {todo.completed && <Check className="w-3 h-3" />}
            </button>

            <div className="flex-1 min-w-0">
              <h3
                className={`text-sm font-medium transition duration-200 ${
                  todo.completed
                    ? 'line-through text-gray-500 dark:text-gray-400'
                    : 'text-gray-900 dark:text-white'
                }`}
              >
                {todo.title}
              </h3>
              
              {todo.description && (
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {todo.description}
                </p>
              )}

              <div className="flex items-center space-x-4 mt-2">
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  getPriorityBadgeColor(todo.priority)
                }`}>
                  {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
                </span>

                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300">
                  <Tag className="w-3 h-3 mr-1" />
                  {todo.category}
                </span>

                {todo.deadline && (
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    isOverdue
                      ? 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
                  }`}>
                    <Clock className="w-3 h-3 mr-1" />
                    {new Date(todo.deadline).toLocaleDateString()}
                  </span>
                )}

                {todo.tags.length > 0 && (
                  <div className="flex items-center space-x-1">
                    {todo.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-300"
                      >
                        #{tag}
                      </span>
                    ))}
                    {todo.tags.length > 2 && (
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        +{todo.tags.length - 2} more
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {isHovered && (
            <div className="flex items-center space-x-2 ml-4">
              <button
                onClick={() => onEdit(todo)}
                className="p-1.5 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition duration-200"
                title="Edit task"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="p-1.5 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition duration-200"
                title="Delete task"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};