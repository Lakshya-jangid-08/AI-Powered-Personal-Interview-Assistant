import { Outlet } from 'react-router-dom';
import { TopNavbar } from '@/components/common/TopNavbar';
import { Footer } from '@/components/common/Footer';

export function MainLayout() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.12),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.12),_transparent_30%)]">
      <TopNavbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}