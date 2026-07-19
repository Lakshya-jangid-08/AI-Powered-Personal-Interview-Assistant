import { Code2, Headphones, MessageSquareQuote, Users } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Card } from '@/components/ui/Card';

const categories = [
  { title: 'Technical', icon: Code2, color: 'from-indigo-600 to-blue-600' },
  { title: 'Behavioral', icon: MessageSquareQuote, color: 'from-violet-600 to-fuchsia-600' },
  { title: 'HR', icon: Users, color: 'from-slate-700 to-slate-900' },
  { title: 'Aptitude', icon: Headphones, color: 'from-emerald-600 to-teal-600' },
];

export function InterviewCategoriesSection() {
  return (
    <section className="section-container py-16 sm:py-24">
      <SectionHeading eyebrow="Categories" title="Practice across the interview types that matter most" />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {categories.map(({ title, icon: Icon, color }) => (
          <Card key={title} className="overflow-hidden p-0">
            <div className={`flex min-h-44 items-end bg-gradient-to-br ${color} p-6 text-white`}>
              <div>
                <Icon className="h-8 w-8" />
                <h3 className="mt-4 text-2xl font-semibold">{title}</h3>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}