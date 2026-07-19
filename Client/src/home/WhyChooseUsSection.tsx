import { BarChart3, Clock3, Eye, SlidersHorizontal } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';

const reasons = [
  { icon: Clock3, title: 'Fast iteration', description: 'Generate sessions quickly and practice when you have a spare 20 minutes.' },
  { icon: Eye, title: 'Clear visibility', description: 'See exactly where your answers are strong and where they need work.' },
  { icon: BarChart3, title: 'Quantified growth', description: 'Monitor scores and trends with a dashboard built for motivation.' },
  { icon: SlidersHorizontal, title: 'Flexible settings', description: 'Tune difficulty, experience level, and session length to your pace.' },
];

export function WhyChooseUsSection() {
  return (
    <section id="about" className="section-container py-16 sm:py-24">
      <SectionHeading eyebrow="Why choose us" title="Built like a modern SaaS dashboard, focused on real performance gains" />
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {reasons.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-950">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-glow">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}