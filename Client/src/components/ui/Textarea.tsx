import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea({ className, label, error, ...props }, ref) {
  const textarea = (
    <textarea
      ref={ref}
      className={cn(
        'min-h-32 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100',
        error && 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/10',
        className
      )}
      {...props}
    />
  );

  if (!label) return textarea;

  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</span>
      {textarea}
      {error ? <span className="text-xs text-rose-500">{error}</span> : null}
    </label>
  );
});