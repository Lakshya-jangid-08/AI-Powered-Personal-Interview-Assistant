import { Brain, ChartColumnBig, Gauge, ShieldCheck, Sparkles, Workflow } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Card } from '@/components/ui/Card';

const features = [
  { icon: Brain, title: 'AI question generation', description: 'Generate role-specific questions instantly based on difficulty and experience level.' },
  { icon: ChartColumnBig, title: 'Performance analytics', description: 'Track score trends, weak areas, and progress across interview attempts.' },
  { icon: Gauge, title: 'Timed interview flow', description: 'Practice under realistic time pressure with a clean, focused session UI.' },
  { icon: ShieldCheck, title: 'Secure auth flow', description: 'JWT-based login, protected routes, and personalized dashboards.' },
  { icon: Sparkles, title: 'Smart feedback', description: 'Receive strengths, weaknesses, and next-step suggestions from the AI layer.' },
  { icon: Workflow, title: 'Modular architecture', description: 'Built with reusable UI, custom hooks, and query-driven state management.' },
];

export function FeaturesSection() {
  return (
    <section id="features" className="section-container py-16 sm:py-24">
      <SectionHeading
        eyebrow="Features"
        title="Everything you need to run a serious interview practice loop"
        description="A polished frontend designed to make repetition feel structured, measurable, and motivating."
      />
      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {features.map(({ icon: Icon, title, description }) => (
          <Card key={title} className="group transition hover:-translate-y-1 hover:shadow-glow">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-glow transition group-hover:scale-105">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-slate-950 dark:text-white">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}