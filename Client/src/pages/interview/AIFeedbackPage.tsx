import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useQuery } from '@tanstack/react-query';
import { PageHeader } from '@/components/common/PageHeader';
import { Card } from '@/components/ui/Card';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { ErrorState } from '@/components/ui/ErrorState';
import { CircularScore } from '@/components/common/CircularScore';
import { interviewApi } from '@/api/interview.api';
import { questionApi } from '@/api/question.api';

export function AIFeedbackPage() {
  const { id } = useParams();
  const interviewQuery = useQuery({ queryKey: ['feedback-interview', id], queryFn: () => interviewApi.getById(id as string), enabled: Boolean(id) });
  const questionsQuery = useQuery({ queryKey: ['feedback-questions', id], queryFn: () => questionApi.list(id as string), enabled: Boolean(id) });

  const questions = useMemo(() => questionsQuery.data ?? [], [questionsQuery.data]);

  const computed = useMemo(() => {
    const answeredQuestions = questions.filter((question) => question.isAnswered && question.evaluation);
    const total = answeredQuestions.length || 1;
    const aggregate = answeredQuestions.reduce(
      (accumulator, question) => {
        const evaluation = question.evaluation!;
        accumulator.overallScore += evaluation.overallScore;
        accumulator.technicalScore += evaluation.technicalScore;
        accumulator.correctnessScore += evaluation.correctnessScore;
        accumulator.strengths.push(...evaluation.strengths);
        accumulator.weaknesses.push(...evaluation.weaknesses);
        accumulator.questions.push({
          questionId: question._id,
          question: question.question,
          score: evaluation.overallScore,
          technicalScore: evaluation.technicalScore,
          correctnessScore: evaluation.correctnessScore,
          feedback: evaluation.feedback,
          expectedAnswer: evaluation.expectedAnswer,
        });
        return accumulator;
      },
      {
        overallScore: 0,
        technicalScore: 0,
        correctnessScore: 0,
        communicationScore: 0,
        problemSolvingScore: 0,
        strengths: [] as string[],
        weaknesses: [] as string[],
        questions: [] as Array<{
          questionId: string;
          question: string;
          score: number;
          technicalScore: number;
          correctnessScore: number;
          feedback: string;
          expectedAnswer: string;
        }>,
      }
    );

    const suggestions = interviewQuery.data?.recommendations ?? [];

    return {
      overallScore: interviewQuery.data?.overallScore ?? 0,
      technicalScore: interviewQuery.data?.technicalScore ?? 0,
      communicationScore: interviewQuery.data?.communicationScore ?? 0,
      problemSolvingScore: interviewQuery.data?.problemSolvingScore ?? 0,
      strengths: interviewQuery.data?.strengths ?? [],
      weaknesses: interviewQuery.data?.weaknesses ?? [],
      suggestions,
      questionWiseFeedback: aggregate.questions,
      performanceSummary: interviewQuery.data?.summary || 'Review the score breakdown below and continue iterating on your weakest areas.',
    };
  }, [interviewQuery.data, questions]);

  if (interviewQuery.isLoading || questionsQuery.isLoading) {
    return <div className="flex min-h-80 items-center justify-center"><LoadingSpinner /></div>;
  }

  if (interviewQuery.isError || questionsQuery.isError || !interviewQuery.data) {
    return <ErrorState message={interviewQuery.error?.message ?? questionsQuery.error?.message ?? 'Feedback could not be loaded.'} />;
  }

  const radarData = [
    { subject: 'Technical', score: computed.technicalScore },
    { subject: 'Communication', score: computed.communicationScore },
    { subject: 'Problem Solving', score: computed.problemSolvingScore }
  ];
  const barData = computed.questionWiseFeedback.map((item) => ({ name: item.question.slice(0, 16), score: item.score }));

  return (
    <div className="space-y-8">
      <PageHeader title="AI Feedback" description="Review your score breakdown, strengths, and detailed question-wise suggestions." />
      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <CircularScore score={computed.overallScore} label="Overall interview score" />
        <Card className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900">
              <p className="text-sm text-slate-500">Technical</p>
              <p className="mt-1 text-2xl font-semibold text-slate-950 dark:text-white">{computed.technicalScore}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900">
              <p className="text-sm text-slate-500">Communication</p>
              <p className="mt-1 text-2xl font-semibold text-slate-950 dark:text-white">{computed.communicationScore}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900">
              <p className="text-sm text-slate-500">Problem Solving</p>
              <p className="mt-1 text-2xl font-semibold text-slate-950 dark:text-white">{computed.problemSolvingScore}</p>
            </div>
          </div>
          <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{computed.performanceSummary}</p>
        </Card>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-950 dark:text-white">Skill Radar</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <Radar dataKey="score" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.25} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-950 dark:text-white">Question-wise feedback</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="4 4" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="score" fill="#4f46e5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <h3 className="text-lg font-semibold text-slate-950 dark:text-white">Strengths</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            {computed.strengths.map((item) => <li key={item}>• {item}</li>)}
          </ul>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold text-slate-950 dark:text-white">Weaknesses</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            {computed.weaknesses.map((item) => <li key={item}>• {item}</li>)}
          </ul>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold text-slate-950 dark:text-white">Suggestions</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            {computed.suggestions.map((item) => <li key={item}>• {item}</li>)}
          </ul>
        </Card>
      </div>
    </div>
  );
}