import { http } from './http';
import type { ApiResponse, Question } from '@/types';

export const questionApi = {
  async getById(questionId: string) {
    const { data } = await http.get<ApiResponse<{ question: Question }>>(`/question/${questionId}`);
    return data.data.question;
  },
  async submitAnswer(questionId: string, answer: string) {
    const { data } = await http.post<ApiResponse<{ question: Question }>>(`/question/${questionId}/answer`, { answer });
    return data.data.question;
  },
  async delete(questionId: string) {
    const { data } = await http.delete<ApiResponse<null>>(`/question/${questionId}`);
    return data.message;
  },
  async list(interviewId: string) {
    const { data } = await http.get<ApiResponse<{ questions: Question[] }>>(`/interview/interview/${interviewId}`);
    return data.data.questions ?? [];
  },
};