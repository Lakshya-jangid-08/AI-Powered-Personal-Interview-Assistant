import type { ReactNode } from 'react';
import { Card } from '@/components/ui/Card';

interface SectionCardProps {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}

export function SectionCard({ title, action, children }: SectionCardProps) {
  return (
    <Card className="space-y-5">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{title}</h3>
        {action}
      </div>
      {children}
    </Card>
  );
}