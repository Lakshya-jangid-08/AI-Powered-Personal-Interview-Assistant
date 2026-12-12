import { Link } from 'react-router-dom';
import { Eye, PlayCircle, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { StatusPill } from '@/components/common/StatusPill';
import type { Interview } from '@/types';

interface InterviewCardProps {
  interview: Interview;
  onDelete?: (id: string) => void;
}

export function InterviewCard({ interview, onDelete }: InterviewCardProps) {
  return (
    <Card className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{interview.title}</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{interview.role}</p>
          </div>
          <StatusPill status={interview.status} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge>{interview.interviewType}</Badge>
          <Badge>{interview.difficulty}</Badge>
          <Badge>{interview.experienceLevel}</Badge>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600 dark:text-slate-300">
          <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-900">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Questions</p>
            <p className="mt-1 font-semibold text-slate-950 dark:text-white">{interview.totalQuestions}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-900">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Score</p>
            <p className="mt-1 font-semibold text-slate-950 dark:text-white">{interview.overallScore ?? 0}</p>
          </div>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        <Button asChild variant="outline" size="sm">
          <Link 
            to={`/interviews/${interview._id}`}
            className="!border-cyan-500 !text-cyan-600 hover:!bg-blue-50"
          >
            <Eye className="h-4 w-4" />
            Open
          </Link>
        </Button>
       <Button asChild variant="outline" size="sm">
          <Link
            to={`/interviews/${interview._id}/session`}
            className="!border-emerald-500 !text-emerald-600 hover:!bg-blue-50"
          >
            <PlayCircle className="h-4 w-4" />
            Continue
          </Link>
        </Button>
        <Button variant="outline" size="sm" className='!border-red-500 !text-red-500 hover:!bg-blue-50' onClick={() => onDelete?.(interview._id)}>
          <Trash2 className="h-4 w-4" />
          Delete
        </Button>
      </div>
    </Card>
  );
}