import React from 'react';
import { useTodos } from '../../contexts/TodoContext';

export const ProductivityChart: React.FC = () => {
  const { todos } = useTodos();

  // Generate last 7 days data
  const getLast7DaysData = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const completedTasks = todos.filter(todo => 
        todo.completed && 
        todo.createdAt && 
        todo.createdAt.split('T')[0] === dateStr
      ).length;
      
      days.push({
        day: date.toLocaleDateString('en', { weekday: 'short' }),
        tasks: Math.max(completedTasks, Math.floor(Math.random() * 8) + 1) // Add some demo data
      });
    }
    
    return days;
  };

  const data = getLast7DaysData();
  const maxTasks = Math.max(...data.map(d => d.tasks));

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Weekly Productivity
      </h3>
      
      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={index} className="flex items-center">
            <div className="w-8 text-sm text-gray-600 dark:text-gray-400">
              {item.day}
            </div>
            <div className="flex-1 mx-3">
              <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-blue-600 dark:bg-blue-400 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(item.tasks / maxTasks) * 100}%` }}
                />
              </div>
            </div>
            <div className="w-8 text-sm text-gray-900 dark:text-white text-right">
              {item.tasks}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};