export interface User {
  id: number;
  username: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  username: string;
  email: string;
}

export interface Project {
  id: number;
  title: string;
  description?: string;
  createdAt: string;
  taskCount: number;
  completedTaskCount: number;
}

export interface ProjectDetail extends Omit<Project, 'taskCount' | 'completedTaskCount'> {
  tasks: Task[];
}

export interface Task {
  id: number;
  title: string;
  dueDate?: string;
  isCompleted: boolean;
  createdAt: string;
  projectId: number;
}

export interface CreateProjectData {
  title: string;
  description?: string;
}

export interface CreateTaskData {
  title: string;
  dueDate?: string;
}

export interface UpdateTaskData {
  title: string;
  dueDate?: string;
  isCompleted: boolean;
}

export interface LoginData {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
}
