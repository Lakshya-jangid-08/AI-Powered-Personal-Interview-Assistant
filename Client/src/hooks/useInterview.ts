import { useQuery } from '@tanstack/react-query';
import { interviewApi } from '@/api/interview.api';

export function useInterview(id?: string) {
  return useQuery({
    queryKey: ['interview', id],
    queryFn: () => interviewApi.getById(id as string),
    enabled: Boolean(id),
  });
}