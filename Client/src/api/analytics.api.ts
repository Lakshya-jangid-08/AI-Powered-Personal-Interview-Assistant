import { http } from './http';
import type { AnalyticsData, ApiResponse } from '@/types';

export const analyticsApi = {
  async getDashboard() {
    const { data } = await http.get<ApiResponse<AnalyticsData>>('/analytics/dashboard');
    return data.data;
  },
};