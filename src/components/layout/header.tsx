import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  onMenuOpen: () => void;
}

export function Header({ onMenuOpen }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 w-full">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-end">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={onMenuOpen}>
            <Menu className="h-6 w-6" />
            <span className="sr-only">Open navigation menu</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
