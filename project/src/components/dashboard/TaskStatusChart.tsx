import React from 'react';
import { useTodos } from '../../contexts/TodoContext';

export const TaskStatusChart: React.FC = () => {
  const { todos } = useTodos();

  const completed = todos.filter(todo => todo.completed).length;
  const pending = todos.filter(todo => !todo.completed).length;
  const total = todos.length;

  const completedPercentage = total > 0 ? (completed / total) * 100 : 0;
  const pendingPercentage = total > 0 ? (pending / total) * 100 : 0;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Task Status Overview
      </h3>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <span className="text-sm text-gray-600 dark:text-gray-400">Completed</span>
          </div>
          <div className="flex items-center">
            <span className="text-sm font-medium text-gray-900 dark:text-white mr-2">
              {completed}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              ({completedPercentage.toFixed(0)}%)
            </span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
            <span className="text-sm text-gray-600 dark:text-gray-400">Pending</span>
          </div>
          <div className="flex items-center">
            <span className="text-sm font-medium text-gray-900 dark:text-white mr-2">
              {pending}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              ({pendingPercentage.toFixed(0)}%)
            </span>
          </div>
        </div>

        <div className="mt-4">
          <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div className="flex h-2 rounded-full overflow-hidden">
              <div
                className="bg-green-500 transition-all duration-300"
                style={{ width: `${completedPercentage}%` }}
              />
              <div
                className="bg-yellow-500 transition-all duration-300"
                style={{ width: `${pendingPercentage}%` }}
              />
            </div>
          </div>
        </div>

        <div className="text-center pt-2">
          <span className="text-2xl font-bold text-gray-900 dark:text-white">
            {total}
          </span>
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Tasks</p>
        </div>
      </div>
    </div>
  );
};