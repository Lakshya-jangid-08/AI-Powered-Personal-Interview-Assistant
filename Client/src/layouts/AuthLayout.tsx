import { Outlet, useLocation } from 'react-router-dom';
import { Logo } from '@/components/common/Logo';

export function AuthLayout() {
  const { pathname } = useLocation();

  const gradient =
    pathname.includes("register")
      ? "bg-gradient-to-br from-red-600 via-rose-600 to-slate-950"
      : "bg-gradient-to-br from-blue-600 via-cyan-500 to-slate-950";
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="grid min-h-screen lg:grid-cols-2">
        <div className={`relative hidden overflow-hidden border-r border-slate-200 p-10 text-white lg:flex lg:flex-col lg:justify-between ${gradient}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.18),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.12),_transparent_24%)]" />
          <div className="relative z-10">
            <Logo />
            <h1 className="mt-12 max-w-lg text-5xl font-semibold tracking-tight">Practice interviews with AI feedback that feels like a real coach.</h1>
            <p className="mt-6 max-w-xl text-lg text-white/80">Track progress, drill weak spots, and build confidence with polished interview flows designed for modern product teams.</p>
          </div>
          <div className="relative z-10 grid grid-cols-3 gap-4 text-sm text-white/80">
            <div className="rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur">AI question generation</div>
            <div className="rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur">Score analytics</div>
            <div className="rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur">Interview history</div>
          </div>
        </div>
        <div className="flex items-center justify-center p-4 sm:p-6 lg:p-10">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}