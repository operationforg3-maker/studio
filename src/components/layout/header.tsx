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
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onMenuOpen}
            className={cn(
              "transition-opacity duration-300",
              isMenuOpen ? "opacity-0" : "opacity-100"
            )}
            aria-hidden={isMenuOpen}
            >
            <Menu className="h-8 w-8" />
            <span className="sr-only">Open navigation menu</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
