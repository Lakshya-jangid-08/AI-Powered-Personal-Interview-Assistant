import { http } from './http';
import type { ApiResponse, AuthCredentials, AuthResponse, ProfileUpdatePayload, RegisterPayload, User } from '@/types';

export const authApi = {
  async login(payload: AuthCredentials) {
    const { data } = await http.post<ApiResponse<{ user: User }>>('/users/login', payload);
    console.log(data);
    return { message: data.message, user: data.data.user } satisfies AuthResponse;
  },
  async register(payload: RegisterPayload) {
    const { data } = await http.post<ApiResponse<{ user: User }>>('/users/register', payload);
    return { message: data.message, user: data.data.user } satisfies AuthResponse;
  },
  async forgotPassword(email: string) {
    const { data } = await http.post<{ message: string }>('/users/forgot-password', { email });
    return data;
  },
  async resetPassword(payload: { token: string; password: string }) {
    const { data } = await http.post<{ message: string }>('/users/reset-password', payload);
    return data;
  },
  async getMe() {
    const { data } = await http.get<ApiResponse<{ user: User }>>('/users/me');
    return data.data;
  },
  async updateProfile(payload: ProfileUpdatePayload) {
    const { data } = await http.put<ApiResponse<{ user: User }>>('/users/me', payload);
    return data.data.user;
  },
  async logout() {
    const { data } = await http.post<ApiResponse<null>>('/users/logout');
    return data.message;
  },
};