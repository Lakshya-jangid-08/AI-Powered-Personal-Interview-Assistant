import { http } from './http';
import type { AnalyticsData } from '@/types';

export const analyticsApi = {
  async getDashboard() {
    const { data } = await http.get<AnalyticsData>('/analytics/dashboard');
    return data;
  },
};