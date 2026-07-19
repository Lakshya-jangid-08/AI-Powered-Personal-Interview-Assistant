import { Link } from 'react-router-dom';
import { BriefcaseBusiness, CalendarClock, BrainCircuit, TrendingUp } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts';
import { useInterviews } from '@/hooks/useInterviews';
import { useAnalytics } from '@/hooks/useAnalytics';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { ErrorState } from '@/components/ui/ErrorState';
import { EmptyState } from '@/components/ui/EmptyState';
import { StatCard } from '@/components/common/StatCard';
import { SectionCard } from '@/components/common/SectionCard';
import { ChartCard } from '@/components/common/ChartCard';
import { PageHeader } from '@/components/common/PageHeader';
import { formatDate } from '@/utils/format';

const pieColors = ['#4f46e5', '#8b5cf6', '#06b6d4', '#10b981'];
const fallbackTrend = [
  { month: 'Jan', score: 72, interviews: 2 },
  { month: 'Feb', score: 76, interviews: 3 },
  { month: 'Mar', score: 81, interviews: 4 },
  { month: 'Apr', score: 85, interviews: 5 },
];

export function DashboardPage() {
  const interviewsQuery = useInterviews();
  const analyticsQuery = useAnalytics();

  if (interviewsQuery.isLoading || analyticsQuery.isLoading) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (interviewsQuery.isError || analyticsQuery.isError) {
    return <ErrorState message={interviewsQuery.error?.message ?? analyticsQuery.error?.message ?? 'Unable to load dashboard.'} />;
  }

  const interviews = interviewsQuery.data ?? [];
  const analytics = analyticsQuery.data;
  const trendData = analytics?.monthlyProgress?.length ? analytics.monthlyProgress : fallbackTrend;
  const scoreDistribution = analytics?.scoreDistribution ?? [
    { name: '80-100', value: 4 },
    { name: '60-79', value: 3 },
    { name: '40-59', value: 2 },
    { name: 'Below 40', value: 1 },
  ];
  const skillRadar = analytics?.skillRadar ?? [
    { subject: 'Communication', score: 82 },
    { subject: 'DSA', score: 76 },
    { subject: 'System Design', score: 69 },
    { subject: 'Aptitude', score: 88 },
    { subject: 'Behavioral', score: 91 },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="Track interview performance, monitor progress, and launch new practice sessions from one place."
        actionLabel="Create interview"
        onAction={() => window.location.assign('/interview/create')}
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Average Score" value={`${analytics?.summary.averageScore ?? 84}%`} change="+6% from last month" icon={<TrendingUp className="h-5 w-5" />} tone="indigo" />
        <StatCard label="Interview Count" value={analytics?.summary.interviewCount ?? interviews.length} change="+3 interviews" icon={<BriefcaseBusiness className="h-5 w-5" />} tone="emerald" />
        <StatCard label="Active Streak" value={`${analytics?.summary.activeStreak ?? 12} days`} change="Keep the momentum going" icon={<CalendarClock className="h-5 w-5" />} tone="amber" />
        <StatCard label="Questions Answered" value={analytics?.summary.totalQuestionsAnswered ?? 128} change="Across recent sessions" icon={<BrainCircuit className="h-5 w-5" />} tone="rose" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <ChartCard title="Monthly Progress" description="Score trend and interview volume over time.">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="4 4" vertical={false} strokeOpacity={0.15} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="interviews" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Score Distribution" description="How your recent scores are distributed.">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={scoreDistribution} dataKey="value" nameKey="name" innerRadius={70} outerRadius={110} paddingAngle={4}>
                  {scoreDistribution.map((entry, index) => (
                    <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <SectionCard title="Recent Interviews" action={<Button asChild variant="outline" size="sm"><Link to="/interviews">View all</Link></Button>}>
          {interviews.length ? (
            <div className="space-y-4">
              {interviews.slice(0, 4).map((interview) => (
                <Card key={interview._id} className="p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h4 className="font-semibold text-slate-950 dark:text-white">{interview.title}</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{interview.role}</p>
                    </div>
                    <span className="text-xs text-slate-400">{formatDate(interview.createdAt)}</span>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <EmptyState title="No interviews yet" message="Create your first mock interview to start tracking progress." actionLabel="Create interview" onAction={() => window.location.assign('/interview/create')} />
          )}
        </SectionCard>

        <ChartCard title="Skill Overview" description="Balanced radar view of your core interview skills.">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={skillRadar}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <Radar dataKey="score" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.25} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
    </div>
  );
}