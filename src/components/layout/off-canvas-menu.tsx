'use client';

import Link from 'next/link';
import { X, Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface OffCanvasMenuProps {
  isOpen: boolean;
  onClose: () => void;
  toggleTheme: () => void;
  currentTheme: string;
}

export function OffCanvasMenu({ isOpen, onClose, toggleTheme, currentTheme }: OffCanvasMenuProps) {
  const navLinkClasses =
    'text-2xl font-semibold transition-colors py-3 block text-center hover:text-off-canvas-accent';

  return (
    <div
      className={`fixed top-0 right-0 h-full bg-off-canvas-background text-off-canvas-foreground z-50 transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} w-full md:w-2/5 shadow-lg`}>
      <div className="flex items-center justify-end p-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="hover:bg-white/10"
        >
          <X className="h-6 w-6" />
          <span className="sr-only">Close menu</span>
        </Button>
      </div>
      <nav className="flex flex-col justify-center h-full pb-20">
        <div className="flex-grow flex flex-col items-center justify-center">
          <Link href="#home" className={navLinkClasses} onClick={onClose}>
            Wprowadzenie
          </Link>
          <Link href="#about" className={navLinkClasses} onClick={onClose}>
            O Mnie
          </Link>
          <Link href="#services" className={navLinkClasses} onClick={onClose}>
            Oferta
          </Link>
          <Link href="#contact" className={navLinkClasses} onClick={onClose}>
            Kontakt
          </Link>
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
          <Button variant="ghost" size="icon" onClick={toggleTheme} className="text-off-canvas-foreground hover:bg-white/10 hover:text-off-canvas-accent">
            {currentTheme === 'light' ? <Sun className="h-6 w-6" /> : <Moon className="h-6 w-6" />}
            <span className="sr-only">Toggle theme</span>
          </Button>
        </div>
      </nav>
    </div>
  );
}
