import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts';
import { useAnalytics } from '@/hooks/useAnalytics';
import { PageHeader } from '@/components/common/PageHeader';
import { StatCard } from '@/components/common/StatCard';
import { ChartCard } from '@/components/common/ChartCard';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { ErrorState } from '@/components/ui/ErrorState';

const pieColors = ['#4f46e5', '#8b5cf6', '#06b6d4', '#10b981'];

export function AnalyticsPage() {
  const analyticsQuery = useAnalytics();

  if (analyticsQuery.isLoading) {
    return <div className="flex min-h-80 items-center justify-center"><LoadingSpinner /></div>;
  }

  if (analyticsQuery.isError || !analyticsQuery.data) {
    return <ErrorState message={analyticsQuery.error?.message ?? 'Analytics could not be loaded.'} />;
  }

  const analytics = analyticsQuery.data;

  return (
    <div className="space-y-8">
      <PageHeader title="Analytics" description="Review your progress across categories, skills, and performance trends." />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Average Score" value={`${analytics.summary.averageScore}%`} change="Up 6 points" />
        <StatCard label="Interview Count" value={analytics.summary.interviewCount} change="12 this month" tone="emerald" />
        <StatCard label="Completion Rate" value={`${analytics.summary.completionRate}%`} change="More finished sessions" tone="amber" />
        <StatCard label="Success Rate" value={`${analytics.summary.successRate}%`} change="Consistent improvement" tone="rose" />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Monthly Progress">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics.monthlyProgress}>
                <CartesianGrid strokeDasharray="4 4" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Category Performance">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.categoryPerformance}>
                <CartesianGrid strokeDasharray="4 4" vertical={false} />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="score" fill="#4f46e5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
      {analytics.recentTrends.length ? (
        <ChartCard title="Recent Interview Scores" description="Quick snapshot of your latest interview performance.">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.recentTrends}>
                <CartesianGrid strokeDasharray="4 4" vertical={false} />
                <XAxis dataKey="label" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      ) : null}
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <ChartCard title="Score Distribution">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={analytics.scoreDistribution} dataKey="value" nameKey="name" innerRadius={70} outerRadius={110} paddingAngle={4}>
                  {analytics.scoreDistribution.map((entry, index) => <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Skill Radar">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={analytics.skillRadar}>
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