import type { ReactNode } from 'react';
import { Card } from '@/components/ui/Card';
import { cn } from '@/utils/cn';

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  icon?: ReactNode;
  tone?: 'indigo' | 'emerald' | 'amber' | 'rose';
}

const toneStyles = {
  indigo: 'from-indigo-500/15 to-indigo-500/5 text-indigo-600 dark:text-indigo-400',
  emerald: 'from-emerald-500/15 to-emerald-500/5 text-emerald-600 dark:text-emerald-400',
  amber: 'from-amber-500/15 to-amber-500/5 text-amber-600 dark:text-amber-400',
  rose: 'from-rose-500/15 to-rose-500/5 text-rose-600 dark:text-rose-400',
};

export function StatCard({ label, value, change, icon, tone = 'indigo' }: StatCardProps) {
  return (
    <Card className={cn('bg-gradient-to-br', toneStyles[tone])}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
          <h3 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">{value}</h3>
          {change ? <p className="mt-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">{change}</p> : null}
        </div>
        {icon ? <div className="rounded-2xl bg-white/60 p-3 text-current backdrop-blur dark:bg-slate-950/60">{icon}</div> : null}
      </div>
    </Card>
  );
}