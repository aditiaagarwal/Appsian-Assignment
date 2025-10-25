import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { projectsAPI, tasksAPI } from '../services/api';
import { ProjectDetail, Task, CreateTaskData, UpdateTaskData } from '../types';

const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newTask, setNewTask] = useState<CreateTaskData>({
    title: '',
    dueDate: '',
  });
  const [editingTask, setEditingTask] = useState<number | null>(null);
  const [editTaskData, setEditTaskData] = useState<UpdateTaskData>({
    title: '',
    dueDate: '',
    isCompleted: false,
  });

  useEffect(() => {
    if (id) {
      fetchProject();
    }
  }, [id]);

  const fetchProject = async () => {
    try {
      const response = await projectsAPI.getById(parseInt(id!));
      setProject(response.data);
    } catch (err: any) {
      setError('Failed to fetch project');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;

    try {
      const response = await tasksAPI.create(parseInt(id!), newTask);
      setProject(prev => prev ? {
        ...prev,
        tasks: [...prev.tasks, response.data]
      } : null);
      setNewTask({ title: '', dueDate: '' });
      setShowCreateForm(false);
    } catch (err: any) {
      setError('Failed to create task');
    }
  };

  const handleUpdateTask = async (taskId: number) => {
    try {
      const response = await tasksAPI.update(taskId, editTaskData);
      setProject(prev => prev ? {
        ...prev,
        tasks: prev.tasks.map(task => task.id === taskId ? response.data : task)
      } : null);
      setEditingTask(null);
    } catch (err: any) {
      setError('Failed to update task');
    }
  };

  const handleDeleteTask = async (taskId: number) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;

    try {
      await tasksAPI.delete(taskId);
      setProject(prev => prev ? {
        ...prev,
        tasks: prev.tasks.filter(task => task.id !== taskId)
      } : null);
    } catch (err: any) {
      setError('Failed to delete task');
    }
  };

  const handleToggleTask = async (task: Task) => {
    const updateData: UpdateTaskData = {
      title: task.title,
      dueDate: task.dueDate,
      isCompleted: !task.isCompleted,
    };

    try {
      const response = await tasksAPI.update(task.id, updateData);
      setProject(prev => prev ? {
        ...prev,
        tasks: prev.tasks.map(t => t.id === task.id ? response.data : t)
      } : null);
    } catch (err: any) {
      setError('Failed to update task');
    }
  };

  const startEditing = (task: Task) => {
    setEditingTask(task.id);
    setEditTaskData({
      title: task.title,
      dueDate: task.dueDate || '',
      isCompleted: task.isCompleted,
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Project not found</h1>
          <Link to="/dashboard" className="text-blue-600 hover:text-blue-800">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/dashboard" className="text-blue-600 hover:text-blue-800 mr-4">
                ← Back to Dashboard
              </Link>
              <h1 className="text-xl font-semibold text-gray-900">{project.title}</h1>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{project.title}</h2>
            {project.description && (
              <p className="text-gray-600 mb-4">{project.description}</p>
            )}
            <p className="text-sm text-gray-500">
              Created {new Date(project.createdAt).toLocaleDateString()}
            </p>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Tasks</h3>
            <button
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Add Task
            </button>
          </div>

          {showCreateForm && (
            <div className="bg-white p-6 rounded-lg shadow mb-6">
              <h4 className="text-lg font-medium text-gray-900 mb-4">Create New Task</h4>
              <form onSubmit={handleCreateTask}>
                <div className="mb-4">
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                    Title *
                  </label>
                  <input
                    type="text"
                    id="title"
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    value={newTask.title}
                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  />
                </div>
                <div className="mb-4">
                  <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700">
                    Due Date
                  </label>
                  <input
                    type="date"
                    id="dueDate"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    value={newTask.dueDate}
                    onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                  />
                </div>
                <div className="flex space-x-3">
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
                  >
                    Create
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCreateForm(false)}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-md text-sm font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {project.tasks.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No tasks yet. Add your first task!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {project.tasks.map((task) => (
                <div key={task.id} className="bg-white rounded-lg shadow p-4">
                  {editingTask === task.id ? (
                    <div className="space-y-4">
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        value={editTaskData.title}
                        onChange={(e) => setEditTaskData({ ...editTaskData, title: e.target.value })}
                      />
                      <input
                        type="date"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        value={editTaskData.dueDate}
                        onChange={(e) => setEditTaskData({ ...editTaskData, dueDate: e.target.value })}
                      />
                      <div className="flex items-center space-x-4">
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={editTaskData.isCompleted}
                            onChange={(e) => setEditTaskData({ ...editTaskData, isCompleted: e.target.checked })}
                            className="mr-2"
                          />
                          Completed
                        </label>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleUpdateTask(task.id)}
                            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingTask(null)}
                            className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-3 py-1 rounded text-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <input
                          type="checkbox"
                          checked={task.isCompleted}
                          onChange={() => handleToggleTask(task)}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <div>
                          <h4 className={`text-lg font-medium ${task.isCompleted ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                            {task.title}
                          </h4>
                          {task.dueDate && (
                            <p className="text-sm text-gray-500">
                              Due: {new Date(task.dueDate).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => startEditing(task)}
                          className="text-blue-600 hover:text-blue-800 text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteTask(task.id)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
