import React from 'react';
import { useTodos } from '../../contexts/TodoContext';
import { StatsCard } from './StatsCard';
import { ProductivityChart } from './ProductivityChart';
import { TaskStatusChart } from './TaskStatusChart';
import { QuickAddTask } from './QuickAddTask';
import { CheckSquare, Clock, AlertTriangle, Calendar } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { getStats, todos } = useTodos();
  const stats = getStats();

  const recentTasks = todos
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Welcome back! Here's what's happening with your tasks.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Tasks"
          value={stats.total}
          icon={CheckSquare}
          color="blue"
          change="All time"
        />
        <StatsCard
          title="Completed"
          value={stats.completed}
          icon={CheckSquare}
          color="green"
          change={`${stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}% completion`}
        />
        <StatsCard
          title="Due Today"
          value={stats.today}
          icon={Calendar}
          color="yellow"
          change="Today's deadline"
        />
        <StatsCard
          title="Overdue"
          value={stats.overdue}
          icon={AlertTriangle}
          color="red"
          change="Need attention"
        />
      </div>

      {/* Charts and Quick Add */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ProductivityChart />
        <TaskStatusChart />
        <QuickAddTask />
      </div>

      {/* Recent Tasks */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Recent Tasks
          </h3>
          <Clock className="w-5 h-5 text-gray-400" />
        </div>
        
        {recentTasks.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckSquare className="w-6 h-6 text-gray-400" />
            </div>
            <p className="text-gray-600 dark:text-gray-400">No tasks yet</p>
            <p className="text-sm text-gray-500 dark:text-gray-500">Add your first task to get started</p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentTasks.map((todo) => (
              <div
                key={todo.id}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      todo.priority === 'high'
                        ? 'bg-red-500'
                        : todo.priority === 'medium'
                        ? 'bg-yellow-500'
                        : 'bg-green-500'
                    }`}
                  />
                  <span className={`text-sm ${
                    todo.completed
                      ? 'line-through text-gray-500 dark:text-gray-400'
                      : 'text-gray-900 dark:text-white'
                  }`}>
                    {todo.title}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-600 px-2 py-1 rounded">
                    {todo.category}
                  </span>
                  {todo.deadline && (
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(todo.deadline).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};