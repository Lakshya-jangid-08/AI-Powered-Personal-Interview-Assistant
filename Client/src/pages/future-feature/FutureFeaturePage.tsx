import { ArrowRight, BrainCircuit, Camera, MessageSquareQuote, Rocket, Route } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/common/PageHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

const futureWork = [
  {
    icon: Camera,
    title: 'Video streaming interviews',
    description: 'We are planning live video streaming so interviews feel closer to a real hiring round.',
  },
  {
    icon: BrainCircuit,
    title: 'Interview with a human or AI',
    description: 'Users will be able to choose between interviewing with another person or with AI.',
  },
  {
    icon: MessageSquareQuote,
    title: 'Live AI feedback',
    description: 'AI will provide feedback instantly while you answer so improvement happens in real time.',
  },
  {
    icon: Route,
    title: 'Complete roadmap pages',
    description: 'Dedicated training roadmaps will be added for Core and DSA preparation.',
  },
  {
    icon: Rocket,
    title: 'Repeated HR and aptitude practice',
    description: 'More repeated HR questions and aptitude questions will be added for strong interview prep.',
  },
];

export function FutureFeaturePage() {
  return (
    <div className="section-container py-10 sm:py-14 lg:py-16">
      <div className="space-y-10">
        <div className="overflow-hidden rounded-[2rem] border border-indigo-200/70 bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-900 px-6 py-14 text-white shadow-2xl shadow-indigo-950/20 sm:px-10">
          <div className="max-w-3xl space-y-6">
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.24em] text-white/80">
              Coming next
            </span>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Future Feature</h1>
              <p className="max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
                Stay tuned with us. We are actively shaping the next version of the platform to make interview practice more real, more interactive, and more useful.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/interviews">
                  Explore interviews
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/">
                  Back to home
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <PageHeader
          title="What we are building"
          description="These are the future works planned for the platform. We will keep improving the learning flow step by step."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {futureWork.map((item) => {
            const Icon = item.icon;

            return (
              <Card key={item.title} className="space-y-4 border-indigo-100/80 bg-white/90 dark:border-indigo-900/40 dark:bg-slate-950/80">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{item.title}</h3>
                  <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{item.description}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}