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
import { useEffect, useState } from 'react';

const pieColors = ['#4f46e5', '#8b5cf6', '#06b6d4', '#10b981'];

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
  
  // Error state
  if (interviewsQuery.isError || analyticsQuery.isError) {
    return (
      <ErrorState
        message={
          interviewsQuery.error?.message ??
          analyticsQuery.error?.message ??
          'Unable to load dashboard.'
        }
      />
    );
  }

  
  // const [interviews, setInterviews] = useState([]);
  // const [analytics, setAnalytics] = useState({});
  // const [trendData, setTrendData] = useState(0);
  // const [scoreDistribution, setScoreDistribution] = useState();
  // const [skillRadar, setSkillRadar] = useState();
  

  const interviews = interviewsQuery.data ?? [];
  const analytics = analyticsQuery.data;
  const trendData = analytics?.monthlyProgress
  const scoreDistribution = analytics?.scoreDistribution
  const skillRadar = analytics?.skillRadar
  
  console.log("interviews " , interviews);
  console.log("analytics ", analytics);
  
    

  // useEffect(() => {
  //   if(interviewsQuery.data) {
  //     setInterviews(interviewsQuery.data);
  //   }
  //   setAnalytics(analyticsQuery.data);
  //   if(analytics.monthlyProgress)
  //     setTrendData(analytics.monthlyProgress);
  //   if(analytics.scoreDistribution)
  //     setScoreDistribution(analytics.scoreDistribution)
  //   if(analytics.skillRadar)
  //     setSkillRadar(analytics.skillRadar)
  // }, [interviewsQuery])
  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="Track interview performance, monitor progress, and launch new practice sessions from one place."
        actionLabel="Create interview"
        onAction={() => window.location.assign('/interview/create')}
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Average Score" value={`${analytics?.summary.averageScore ?? 84}%`} change="increased" icon={<TrendingUp className="h-5 w-5" />} tone="indigo" />
        <StatCard label="Interview Count" value={analytics?.summary.interviewCount ?? interviews.length} icon={<BriefcaseBusiness className="h-5 w-5" />} tone="emerald" />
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
                  {scoreDistribution?.map((entry, index) => (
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
            <EmptyState title="No interviews yet" message="Create your first mock interview to start tracking progress." actionLabel="Create interview" onAction={() => window.location.assign('/interviews/create')} />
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