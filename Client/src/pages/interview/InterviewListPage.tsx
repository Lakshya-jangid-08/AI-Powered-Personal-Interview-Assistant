import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useMutation } from '@tanstack/react-query';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/ui/EmptyState';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { Pagination } from '@/components/ui/Pagination';
import { InterviewFilters } from '@/interview/InterviewFilters';
import { InterviewCard } from '@/interview/InterviewCard';
import { useInterviews } from '@/hooks/useInterviews';
import { interviewApi } from '@/api/interview.api';
import { getErrorMessage } from '@/utils/getErrorMessage';
const EMPTY_INTERVIEWS: never[] = [];

export function InterviewListPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [page, setPage] = useState(1);
  const navigate = useNavigate();
  const interviewsQuery = useInterviews();
  const deleteMutation = useMutation({
    mutationFn: interviewApi.delete,
    onSuccess: () => toast.success('Interview deleted'),
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const interviews = interviewsQuery.data ?? EMPTY_INTERVIEWS;
  const filtered = useMemo(() => {
    return interviews.filter((interview) => {
      const matchesSearch = `${interview.title} ${interview.role}`.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = status === 'all' || interview.status === status;
      return matchesSearch && matchesStatus;
    });
  }, [interviews, search, status]);

  const pageSize = 6;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  if (interviewsQuery.isLoading) {
    return <div className="flex min-h-80 items-center justify-center"><LoadingSpinner /></div>;
  }

  if (interviewsQuery.isError) {
    return <EmptyState title="Could not load interviews" message={interviewsQuery.error.message} actionLabel="Create interview" onAction={() => navigate('/interview/create')} />;
  }

  return (
    <div className="space-y-8">
      <PageHeader title="My Interviews" description="Search, filter, and continue any saved interview session." actionLabel="Create interview" onAction={() => navigate('/interview/create')} />
      <InterviewFilters search={search} status={status} onSearchChange={(value) => { setSearch(value); setPage(1); }} onStatusChange={(value) => { setStatus(value); setPage(1); }} />
      {paginated.length ? (
        <>
          <div className="grid gap-5 xl:grid-cols-2">
            {paginated.map((interview) => (
              <InterviewCard key={interview._id} interview={interview} onDelete={(id) => deleteMutation.mutate(id)} />
            ))}
          </div>
          <Pagination page={currentPage} totalPages={totalPages} onPageChange={setPage} />
        </>
      ) : (
        <EmptyState title="No interviews found" message="Try another search or create a new interview to get started." actionLabel="Create interview" onAction={() => navigate('/interview/create')} />
      )}
    </div>
  );
}