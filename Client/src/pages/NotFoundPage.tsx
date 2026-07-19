import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="section-container flex min-h-[70vh] items-center justify-center py-20 text-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-indigo-600">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 dark:text-white">Page not found</h1>
        <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">The page you were looking for does not exist.</p>
        <Button className="mt-6" asChild>
          <Link to="/">Go home</Link>
        </Button>
      </div>
    </div>
  );
}