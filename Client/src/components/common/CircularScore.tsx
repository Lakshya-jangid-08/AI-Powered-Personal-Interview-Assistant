import { ProgressRing } from '@/components/ui/ProgressRing';

interface CircularScoreProps {
  score: number;
  label: string;
}

export function CircularScore({ score, label }: CircularScoreProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
      <div className="relative flex items-center justify-center">
        <ProgressRing value={score} />
        <div className="absolute text-center">
          <div className="text-3xl font-semibold text-slate-950 dark:text-white">{Math.round(score)}</div>
          <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Score</div>
        </div>
      </div>
      <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-300">{label}</p>
    </div>
  );
}