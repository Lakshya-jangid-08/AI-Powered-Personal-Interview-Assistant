import { forwardRef, type SelectHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select({ className, label, error, children, ...props }, ref) {
  const select = (
    <select
      ref={ref}
      className={cn(
        'h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100',
        error && 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/10',
        className
      )}
      {...props}
    >
      {children}
    </select>
  );

  if (!label) return select;

  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</span>
      {select}
      {error ? <span className="text-xs text-rose-500">{error}</span> : null}
    </label>
  );
});