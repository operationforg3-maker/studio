import Link from 'next/link';
import { MountainIcon, Menu, Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  onMenuOpen: () => void;
  toggleTheme: () => void;
  currentTheme: string;
}

export function Header({ onMenuOpen, toggleTheme, currentTheme }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="#home" className="flex items-center gap-2 font-bold" aria-label="Home">
          <MountainIcon className="h-6 w-6 text-primary" />
          <span className="hidden sm:inline">Aleksandra Gierczyk</span>
        </Link>
        <div className="flex items-center gap-2">
           <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {currentTheme === 'light' ? <Sun className="h-6 w-6" /> : <Moon className="h-6 w-6" />}
            <span className="sr-only">Toggle theme</span>
          </Button>
          <Button variant="ghost" size="icon" onClick={onMenuOpen}>
            <Menu className="h-6 w-6" />
            <span className="sr-only">Open navigation menu</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
