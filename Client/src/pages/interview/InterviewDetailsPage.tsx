import { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useMutation } from '@tanstack/react-query';
import { PageHeader } from '@/components/common/PageHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { ErrorState } from '@/components/ui/ErrorState';
import { useInterview } from '@/hooks/useInterview';
import { interviewApi } from '@/api/interview.api';
import { StatusPill } from '@/components/common/StatusPill';
import { getErrorMessage } from '@/utils/getErrorMessage';

export function InterviewDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const interviewQuery = useInterview(id);
  const generateMutation = useMutation({ mutationFn: () => interviewApi.generateQuestions(id as string), onSuccess: () => toast.success('Questions generated'), onError: (error) => toast.error(getErrorMessage(error)) });
  const deleteMutation = useMutation({ mutationFn: () => interviewApi.delete(id as string), onSuccess: () => { toast.success('Interview deleted'); navigate('/interviews'); }, onError: (error) => toast.error(getErrorMessage(error)) });
  
  const interview = interviewQuery.data;
  console.log(interview);
  const questionCount = useMemo(() => interview?.questions?.length ?? interview?.totalQuestions ?? 0, [interview]);

  if (interviewQuery.isLoading) {
    return <div className="flex min-h-80 items-center justify-center"><LoadingSpinner /></div>;
  }

  if (interviewQuery.isError || !interview) {
    return <ErrorState message={interviewQuery.error?.message ?? 'Interview could not be loaded.'} />;
  }

  return (
    <div className="space-y-8">
      <PageHeader title={interview.title} description="Interview details and management actions." />
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <StatusPill status={interview.status} />
            <Badge>{interview.interviewType}</Badge>
            <Badge>{interview.difficulty}</Badge>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">Role</p>
              <p className="mt-1 font-semibold text-slate-950 dark:text-white">{interview.role}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">Question count</p>
              <p className="mt-1 font-semibold text-slate-950 dark:text-white">{questionCount}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">Duration</p>
              <p className="mt-1 font-semibold text-slate-950 dark:text-white">{interview.duration} minutes</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">Experience</p>
              <p className="mt-1 font-semibold text-slate-950 dark:text-white">{interview.experienceLevel}</p>
            </div>
          </div>
        </Card>
        <Card className="space-y-4">
          <Button className="w-full" onClick={() => generateMutation.mutate()} isLoading={generateMutation.isPending}>Generate Questions</Button>
          <Button className="w-full" variant="outline" onClick={() => navigate(`/interviews/${id}/session`)}>Start Interview</Button>
          <Button className="w-full" variant="danger" onClick={() => deleteMutation.mutate()} isLoading={deleteMutation.isPending}>Delete Interview</Button>
          <Button className="w-full" asChild variant="ghost">
            <Link to={`/interviews/${id}/feedback`}>View AI Feedback</Link>
          </Button>
        </Card>
      </div>
    </div>
  );
}