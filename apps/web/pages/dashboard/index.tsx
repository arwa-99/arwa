import { useState } from 'react';
import { useQuery } from 'react-query';
import { Layout } from '../../components/Layout';
import { Timer } from '../../components/Timer';
import { api } from '../../lib/api';

interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in-progress' | 'completed';
  elapsedTime: number;
  estimatedTime?: number;
  subject?: string;
  priority?: 'low' | 'medium' | 'high';
}

const statusColors: Record<Task['status'], string> = {
  'todo': 'bg-gray-100 text-gray-800 border-gray-300',
  'in-progress': 'bg-yellow-100 text-yellow-800 border-yellow-300',
  'completed': 'bg-green-100 text-green-800 border-green-300',
};

const statusLabels: Record<Task['status'], string> = {
  'todo': 'To Do',
  'in-progress': 'In Progress',
  'completed': 'Completed',
};

export default function DashboardPage() {
  const [taskTimers, setTaskTimers] = useState<Record<string, boolean>>({});

  const { data: tasks = [], isLoading, error } = useQuery<Task[]>(
    'tasks',
    () => api.getTasks(),
    { refetchInterval: 30000 } // Refetch every 30 seconds
  );

  const handleTaskStatusChange = async (taskId: string, newStatus: Task['status']) => {
    try {
      await api.updateTaskStatus(taskId, newStatus);
      // The query will be automatically refetched by React Query
    } catch (err) {
      console.error('Failed to update task status:', err);
    }
  };

  const handleTimerToggle = (taskId: string) => {
    setTaskTimers((prev) => ({
      ...prev,
      [taskId]: !prev[taskId],
    }));
  };

  const handleTimeUpdate = async (taskId: string, elapsedTime: number) => {
    try {
      await api.updateTaskTimer(taskId, elapsedTime);
    } catch (err) {
      console.error('Failed to update task timer:', err);
    }
  };

  if (error) {
    return (
      <Layout>
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
          Failed to load tasks
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Today&apos;s Tasks</h1>
          <p className="text-gray-600 mt-1">
            {tasks.filter((t) => t.status !== 'completed').length} task
            {tasks.filter((t) => t.status !== 'completed').length !== 1 ? 's' : ''} remaining
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-600">No tasks for today. Great job!</p>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {tasks.map((task) => (
              <div
                key={task.id}
                className={`p-6 rounded-lg border-2 bg-white transition ${statusColors[task.status]}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
                    {task.subject && (
                      <p className="text-sm text-gray-600 mt-1">{task.subject}</p>
                    )}
                  </div>
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${statusColors[task.status]}`}>
                    {statusLabels[task.status]}
                  </span>
                </div>

                {task.description && (
                  <p className="text-gray-700 mb-4">{task.description}</p>
                )}

                <div className="mb-4">
                  <Timer
                    taskId={task.id}
                    initialTime={task.elapsedTime}
                    isRunning={taskTimers[task.id] || false}
                    onTimeUpdate={(time) => handleTimeUpdate(task.id, time)}
                  />
                </div>

                <div className="flex gap-2 flex-wrap">
                  <button
                    onClick={() => handleTimerToggle(task.id)}
                    className={`px-3 py-1 text-sm font-medium rounded transition ${
                      taskTimers[task.id]
                        ? 'bg-red-500 text-white hover:bg-red-600'
                        : 'bg-indigo-500 text-white hover:bg-indigo-600'
                    }`}
                  >
                    {taskTimers[task.id] ? 'Stop Timer' : 'Start Timer'}
                  </button>

                  {task.status !== 'completed' && (
                    <button
                      onClick={() =>
                        handleTaskStatusChange(
                          task.id,
                          task.status === 'todo' ? 'in-progress' : 'completed'
                        )
                      }
                      className="px-3 py-1 text-sm font-medium rounded bg-green-500 text-white hover:bg-green-600 transition"
                    >
                      {task.status === 'todo' ? 'Start' : 'Complete'}
                    </button>
                  )}

                  {task.status !== 'todo' && (
                    <button
                      onClick={() => handleTaskStatusChange(task.id, 'todo')}
                      className="px-3 py-1 text-sm font-medium rounded bg-gray-500 text-white hover:bg-gray-600 transition"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
