import { useQuery } from '@tanstack/react-query';
import { interviewApi } from '@/api/interview.api';

export function useInterviews() {
  return useQuery({
    queryKey: ['interviews'],
    queryFn: interviewApi.list,
  });
}