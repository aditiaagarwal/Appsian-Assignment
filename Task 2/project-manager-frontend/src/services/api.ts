import axios, { AxiosResponse } from 'axios';
import { AuthResponse, LoginData, RegisterData, Project, ProjectDetail, Task, CreateProjectData, CreateTaskData, UpdateTaskData } from '../types';

const API_BASE_URL = 'http://localhost:7000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (data: LoginData): Promise<AxiosResponse<AuthResponse>> =>
    api.post('/auth/login', data),
  
  register: (data: RegisterData): Promise<AxiosResponse<AuthResponse>> =>
    api.post('/auth/register', data),
};

export const projectsAPI = {
  getAll: (): Promise<AxiosResponse<Project[]>> =>
    api.get('/projects'),
  
  getById: (id: number): Promise<AxiosResponse<ProjectDetail>> =>
    api.get(`/projects/${id}`),
  
  create: (data: CreateProjectData): Promise<AxiosResponse<Project>> =>
    api.post('/projects', data),
  
  delete: (id: number): Promise<AxiosResponse<void>> =>
    api.delete(`/projects/${id}`),
};

export const tasksAPI = {
  create: (projectId: number, data: CreateTaskData): Promise<AxiosResponse<Task>> =>
    api.post(`/tasks/projects/${projectId}/tasks`, data),
  
  update: (taskId: number, data: UpdateTaskData): Promise<AxiosResponse<Task>> =>
    api.put(`/tasks/${taskId}`, data),
  
  delete: (taskId: number): Promise<AxiosResponse<void>> =>
    api.delete(`/tasks/${taskId}`),
};

export default api;
