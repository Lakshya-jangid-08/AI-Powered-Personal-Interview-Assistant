import { LayoutDashboard, PlusCircle, FolderOpen, LineChart, User, Settings, LogOut } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

const navClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${isActive ? 'bg-indigo-600 text-white shadow-glow' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`;

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/interview/create', label: 'Create Interview', icon: PlusCircle },
  { to: '/interviews', label: 'My Interviews', icon: FolderOpen },
  { to: '/analytics', label: 'Analytics', icon: LineChart },
  { to: '/profile', label: 'Profile', icon: User },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const { logout } = useAuth();

  return (
    <aside className="flex h-full flex-col gap-6 p-4">
      <div className="rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
        <p className="text-xs font-semibold uppercase text-indigo-600 dark:text-indigo-400">Workspace</p>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Stay organized and improve with every mock session.</p>
      </div>
      <nav className="space-y-2">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={navClass}>
            <Icon className="h-4 w-4" />
            {label}
          </NavLink>
        ))}
      </nav>
      <button onClick={logout} className="mt-auto flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40">
        <LogOut className="h-4 w-4" />
        Logout
      </button>
    </aside>
  );
}