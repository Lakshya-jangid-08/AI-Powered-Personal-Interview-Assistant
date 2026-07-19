import { APP_NAME } from '@/constants';

export function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-white/70 py-8 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
      <div className="section-container flex flex-col gap-4 text-sm text-slate-500 md:flex-row md:items-center md:justify-between dark:text-slate-400">
        <p>© {new Date().getFullYear()} {APP_NAME}. All rights reserved.</p>
        <p>Built for focused interview preparation and measurable progress.</p>
      </div>
    </footer>
  );
}