import { ArrowRight, Bot, FileText, PenTool } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';

const steps = [
  { icon: FileText, title: 'Create interview', description: 'Choose a role, difficulty, type, and question count.' },
  { icon: Bot, title: 'Generate questions', description: 'The backend AI service returns tailored questions.' },
  { icon: PenTool, title: 'Answer and review', description: 'Write answers, get feedback, and identify improvement areas.' },
];

export function HowItWorksSection() {
  return (
    <section className="section-container py-16 sm:py-24">
      <SectionHeading eyebrow="How it works" title="A simple flow that keeps practice frictionless" />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {steps.map(({ icon: Icon, title, description }, index) => (
          <div key={title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-glow">
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-sm font-semibold text-slate-400">0{index + 1}</span>
            </div>
            <h3 className="mt-5 text-lg font-semibold text-slate-950 dark:text-white">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
            <ArrowRight className="mt-5 h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          </div>
        ))}
      </div>
    </section>
  );
}