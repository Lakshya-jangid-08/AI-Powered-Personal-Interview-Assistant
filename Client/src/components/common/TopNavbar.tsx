import { Menu, UserCircle2 } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { APP_NAME } from '@/constants';
import { useAuth } from '@/context/AuthContext';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { ThemeToggle } from './ThemeToggle';

interface TopNavbarProps {
  onMenuClick?: () => void;
}

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-4 py-2 text-sm font-medium transition ${isActive ? 'bg-indigo-600 text-white shadow-glow' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`;

export function TopNavbar({ onMenuClick }: TopNavbarProps) {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="section-container flex h-20 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-glow">
            <UserCircle2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-md font-semibold text-slate-800 dark:text-white">InterviewPilot</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">{APP_NAME}</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          <NavLink to="/" className={linkClass} end>Home</NavLink>
          <NavLink to="/#features" className={linkClass}>Features</NavLink>
          <NavLink to="/#about" className={linkClass}>About</NavLink>
          {!isAuthenticated ? (
            <>
              <NavLink to="/login" className={linkClass}>Login</NavLink>
              <NavLink to="/register" className={linkClass}>Register</NavLink>
            </>
          ) : null}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {onMenuClick ? (
            <Button variant="outline" size="sm" className="lg:hidden" onClick={onMenuClick} aria-label="Open menu">
              <Menu className="h-4 w-4" />
            </Button>
          ) : null}
          {isAuthenticated ? (
            <div className="hidden items-center gap-3 md:flex">
              {user ? <Avatar name={user.name} /> : null}
              <div className="text-left">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{user?.name ?? 'User'}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={logout}>Logout</Button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}