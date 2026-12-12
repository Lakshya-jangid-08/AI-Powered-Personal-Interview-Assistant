import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { PageHeader } from '@/components/common/PageHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { ErrorState } from '@/components/ui/ErrorState';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { questionApi } from '@/api/question.api';
import type { Question } from '@/types';
import { interviewApi } from '@/api/interview.api';
import { getErrorMessage } from '@/utils/getErrorMessage';
import { useAuth } from '@/context/AuthContext';

export function InterviewSessionPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { refreshProfile } = useAuth();
  const questionsQuery = useQuery({ queryKey: ['session-questions', id], queryFn: () => questionApi.list(id as string), enabled: Boolean(id) });
  const saveAnswerMutation = useMutation({
    mutationFn: ({ questionId, answer }: { questionId: string; answer: string }) => questionApi.submitAnswer(questionId, answer),
    onError: (error) => toast.error(getErrorMessage(error)),
  });
  const completeInterviewMutation = useMutation({
    mutationFn: (id: string) => interviewApi.completeInterview(id),
    onSuccess: async () => {
      void queryClient.invalidateQueries({ queryKey: ['analytics'] });
      void queryClient.invalidateQueries({ queryKey: ['interviews'] });
      try {
        await refreshProfile();
      } catch (error) {
        toast.error(getErrorMessage(error));
      }
      toast.success('Interview submitted for feedback');
      navigate(`/interviews/${id}/feedback`);
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(30 * 60);
  const currentQuestion: Question | undefined = questionsQuery.data?.[currentIndex];
  const currentAnswer = answers[currentQuestion?._id ?? ''] ?? '';
  const debouncedAnswer = useDebouncedValue(currentAnswer, 500);

  const lastSavedAnswer = useRef("");
  useEffect(() => {
      if (!currentQuestion) return;
      if (!debouncedAnswer.trim()) return;

      if (lastSavedAnswer.current === debouncedAnswer) {
        return;
      }

      lastSavedAnswer.current = debouncedAnswer;

      saveAnswerMutation.mutate({
          questionId: currentQuestion._id,
          answer: debouncedAnswer,
      });

  }, [debouncedAnswer, currentQuestion]);

  useEffect(() => {
    if (!questionsQuery.data?.length) return;
    setAnswers((existing) => {
      const nextAnswers = { ...existing };
      questionsQuery.data!.forEach((question) => {
        if (question.userAnswer && !nextAnswers[question._id]) {
          nextAnswers[question._id] = question.userAnswer;
        }
      });
      return nextAnswers;
    });
  }, [questionsQuery.data]);

  useEffect(() => {
    const timer = window.setInterval(() => setSecondsLeft((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const progress = useMemo(() => (questionsQuery.data?.length ? ((currentIndex + 1) / questionsQuery.data.length) * 100 : 0), [currentIndex, questionsQuery.data?.length]);

  if (questionsQuery.isLoading) {
    return <div className="flex min-h-80 items-center justify-center"><LoadingSpinner /></div>;
  }

  if (questionsQuery.isError) {
    return <ErrorState message={questionsQuery.error.message} />;
  }

  if (!questionsQuery.data?.length) {
    return <ErrorState title="No questions available" message="Generate interview questions before starting the session." onRetry={() => navigate(`/interviews/${id}`)} />;
  }

  const updateAnswer = (value: string) => {
    if (!currentQuestion) return;
    setAnswers((existing) => ({ ...existing, [currentQuestion._id]: value }));
  };

  const handleNext = () => setCurrentIndex((value) => Math.min(value + 1, questionsQuery.data!.length - 1));
  const handlePrevious = () => setCurrentIndex((value) => Math.max(value - 1, 0));
  const handleSubmitInterview = async () => {
    if (currentQuestion && currentAnswer.trim()) {
      try {
        await saveAnswerMutation.mutateAsync({ questionId: currentQuestion._id, answer: currentAnswer });
      } catch {
        return;
      }
    }
    completeInterviewMutation.mutate(id!);
  };

  return (
    <div className="space-y-8">
      <PageHeader title="Interview Session" description="Answer questions in a structured flow with autosave and timing guidance." />
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Question {currentIndex + 1} of {questionsQuery.data.length}</p>
              <h2 className="mt-1 text-2xl font-semibold text-slate-950 dark:text-white">{currentQuestion?.question}</h2>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{currentQuestion?.category} • {currentQuestion?.topic}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Countdown</p>
                <p className="text-lg font-semibold text-slate-950 dark:text-white">{Math.floor(secondsLeft / 60).toString().padStart(2, '0')}:{(secondsLeft % 60).toString().padStart(2, '0')}</p>
              </div>
              <ProgressRing value={progress} size={92} strokeWidth={10} />
            </div>
          </div>
          <div>
            <div className="mb-3 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 transition-all" style={{ width: `${progress}%` }} />
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Auto save is enabled for your current response.</p>
          </div>
          <Textarea value={currentAnswer} onChange={(event) => updateAnswer(event.target.value)} placeholder="Type your answer here..." />
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" onClick={handlePrevious} disabled={currentIndex === 0}>Previous</Button>
            <Button variant="outline" onClick={handleNext} disabled={currentIndex === questionsQuery.data.length - 1}>Next</Button>
            <Button onClick={() => void handleSubmitInterview()}>Submit</Button>
          </div>
        </Card>

        <Card className="space-y-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">Session overview</p>
            <h3 className="mt-2 text-xl font-semibold text-slate-950 dark:text-white">Autosave and answer tracking</h3>
          </div>
          <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
            <p>Question count: {questionsQuery.data.length}</p>
            <p>Answered: {Object.values(answers).filter(Boolean).length}</p>
            <p>Status: <span className="font-medium text-emerald-600 dark:text-emerald-400">Auto saving</span></p>
          </div>
          <Button className="w-full" variant="ghost" onClick={() => navigate(`/interviews/${id}`)}>Exit session</Button>
        </Card>
      </div>
    </div>
  );
}