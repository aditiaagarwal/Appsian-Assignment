import axios from 'axios';
import { TaskItem, CreateTaskRequest } from '../types/TaskItem';

const API_BASE_URL = 'https://localhost:7000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const taskApi = {
  // GET /api/tasks
  getAllTasks: async (): Promise<TaskItem[]> => {
    const response = await api.get<TaskItem[]>('/tasks');
    return response.data;
  },

  // POST /api/tasks
  createTask: async (description: string): Promise<TaskItem> => {
    const request: CreateTaskRequest = { description };
    const response = await api.post<TaskItem>('/tasks', request);
    return response.data;
  },

  // PUT /api/tasks/{id}
  updateTask: async (id: string, task: TaskItem): Promise<void> => {
    await api.put(`/tasks/${id}`, task);
  },

  // DELETE /api/tasks/{id}
  deleteTask: async (id: string): Promise<void> => {
    await api.delete(`/tasks/${id}`);
  },
};
