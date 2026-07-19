import type { ReactNode } from 'react';
import { Card } from '@/components/ui/Card';
import { Logo } from '@/components/common/Logo';

export function AuthCard({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <Card className="w-full max-w-md mx-auto space-y-6">
      <Logo />
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">{title}</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
      </div>
      {children}
    </Card>
  );
}