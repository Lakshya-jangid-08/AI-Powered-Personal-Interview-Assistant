import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Sidebar } from '@/components/common/Sidebar';
import { Logo } from '@/components/common/Logo';
import { Footer } from '@/components/common/Footer';
import { Button } from '@/components/ui/Button';
import { ThemeToggle } from '@/components/common/ThemeToggle';

export function DashboardLayout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80 lg:hidden">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          <Logo />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="outline" size="sm" onClick={() => setMobileSidebarOpen((value) => !value)}>
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto grid min-h-[calc(100vh-0px)] max-w-[1600px] lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-slate-200 bg-white shadow-soft transition-transform duration-300 lg:static lg:translate-x-0 lg:border-none lg:bg-transparent lg:shadow-none dark:border-slate-800 dark:bg-slate-950 ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
          <div className="flex h-full flex-col">
            <div className="hidden border-b border-slate-200 p-4 lg:block dark:border-slate-800">
              <Logo />
            </div>
            <Sidebar />
          </div>
        </aside>

        <div className="flex min-w-0 flex-col">
          <div className="hidden h-16 items-center justify-end gap-2 border-b border-slate-200/70 bg-white/80 px-6 backdrop-blur-xl lg:flex dark:border-slate-800 dark:bg-slate-950/80">
            <ThemeToggle />
          </div>
          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
            <Outlet />
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
}