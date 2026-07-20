import { Bot } from 'lucide-react';
import { Link } from 'react-router-dom';
import { APP_NAME } from '@/constants';

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3 transition-opacity hover:opacity-90">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-glow">
        <Bot className="h-5 w-5" />
      </div>
      <div>
        <p className="text-lg font-bold text-slate-800 dark:text-white">InterviewPilot</p>
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{APP_NAME}</p>
      </div>
    </Link>
  );
}