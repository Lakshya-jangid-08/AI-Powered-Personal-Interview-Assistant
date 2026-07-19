import { http } from './http';
import type { ApiResponse, CreateInterviewPayload, Interview } from '@/types';

export const interviewApi = {
  async list() {
    const { data } = await http.get<ApiResponse<{ interviews: Interview[] }>>('/interview');
    return data.data.interviews;
  },
  async getById(id: string) {
    const { data } = await http.get<ApiResponse<{ interview: Interview }>>(`/interview/${id}`);
    return data.data.interview;
  },
  async create(payload: CreateInterviewPayload) {
    const { data } = await http.post<ApiResponse<{ interview: Interview }>>('/interview', payload);
    return data.data.interview;
  },
  async delete(id: string) {
    const { data } = await http.delete<ApiResponse<null>>(`/interview/${id}`);
    return data;
  },
  async generateQuestions(id: string) {
    const { data } = await http.post<ApiResponse<{ interviewId: string; totalQuestions: number; questions: Interview['questions'] }>>(`/interview/generate/${id}`);
    return data.data;
  },
  async listQuestions(id: string) {
    const { data } = await http.get<ApiResponse<{ questions: Interview['questions'] }>>(`/interview/interview/${id}`);
    return data.data.questions ?? [];
  },
  async completeInterview(id: string) {
    const { data } = await http.put<ApiResponse<{ interview: Interview }>>(
      `/interview/${id}/complete`
    );
    return data.data.interview;
  },
};