import { Badge } from '@/components/ui/Badge';
import type { InterviewStatus } from '@/types';

const statusTone: Record<InterviewStatus, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  Pending: 'warning',
  'In Progress': 'info',
  Completed: 'success',
};

export function StatusPill({ status }: { status: InterviewStatus }) {
  return <Badge variant={statusTone[status]}>{status}</Badge>;
}