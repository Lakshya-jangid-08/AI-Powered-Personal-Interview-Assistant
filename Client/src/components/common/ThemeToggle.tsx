import { MoonStar, SunMedium } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/context/ThemeContext';

export function ThemeToggle() {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <Button variant='outline' size="sm" onClick={toggleTheme} aria-label="Toggle theme">
      <span className="hidden sm:inline px-1">{isDarkMode ? 'Light' : 'Dark'}</span>
    </Button>
  );
}