import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

export const api = {
  // Auth endpoints
  async login(email: string, password: string) {
    const response = await apiClient.post('/auth/login', { email, password });
    return response.data;
  },

  async signup(email: string, password: string, name: string) {
    const response = await apiClient.post('/auth/signup', { email, password, name });
    return response.data;
  },

  async logout() {
    await apiClient.post('/auth/logout');
  },

  async getMe() {
    const response = await apiClient.get('/auth/me');
    return response.data;
  },

  // Onboarding endpoints
  async submitOnboarding(data: {
    subjects: string[];
    dailyHours: number;
    goal: string;
  }) {
    const response = await apiClient.post('/onboarding', data);
    return response.data;
  },

  // Tasks endpoints
  async getTasks(date?: string) {
    const response = await apiClient.get('/tasks', {
      params: { date },
    });
    return response.data;
  },

  async updateTaskStatus(taskId: string, status: string) {
    const response = await apiClient.patch(`/tasks/${taskId}`, { status });
    return response.data;
  },

  async updateTaskTimer(taskId: string, elapsedTime: number) {
    const response = await apiClient.patch(`/tasks/${taskId}/timer`, { elapsedTime });
    return response.data;
  },

  // Study plan endpoints
  async getStudyPlan() {
    const response = await apiClient.get('/study-plan');
    return response.data;
  },

  async updateStudyPlan(data: {
    subjects: Array<{ name: string; lessons: number; deadline: string }>;
  }) {
    const response = await apiClient.put('/study-plan', data);
    return response.data;
  },

  // Chat endpoints
  async sendChatMessage(message: string) {
    const response = await apiClient.post('/chat', { message });
    return response.data;
  },

  async getChatHistory() {
    const response = await apiClient.get('/chat/history');
    return response.data;
  },

  // Settings endpoints
  async updateSettings(settings: {
    language?: string;
    theme?: string;
  }) {
    const response = await apiClient.patch('/settings', settings);
    return response.data;
  },

  async getShareLink() {
    const response = await apiClient.get('/settings/share-link');
    return response.data;
  },
};
