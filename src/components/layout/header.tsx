import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface HeaderProps {
  onMenuOpen: () => void;
  isMenuOpen: boolean;
}

export function Header({ onMenuOpen, isMenuOpen }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 w-full">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-end">
        {/* The menu button is now in layout.tsx */}
      </div>
    </header>
  );
}
