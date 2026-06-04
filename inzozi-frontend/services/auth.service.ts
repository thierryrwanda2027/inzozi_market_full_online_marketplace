import { api } from '../lib/api';

export const authService = {
  async register(data: any) {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  async login(credentials: any) {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  async verify(data: { userId: string; otp: string }) {
    const response = await api.post('/auth/verify', data);
    return response.data;
  },

  async refresh(refreshToken: string) {
    const response = await api.post('/auth/refresh', { refreshToken });
    return response.data;
  },

  async logout(refreshToken?: string) {
    const response = await api.post('/auth/logout', { refreshToken });
    return response.data;
  },
};
