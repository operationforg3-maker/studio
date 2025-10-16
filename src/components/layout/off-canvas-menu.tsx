'use client';

import Link from 'next/link';
import { X, Sun, Moon, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

interface OffCanvasMenuProps {
  isOpen: boolean;
  onClose: () => void;
  toggleTheme: () => void;
  currentTheme: string;
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
}

export function OffCanvasMenu({ isOpen, onClose, toggleTheme, currentTheme, increaseFontSize, decreaseFontSize }: OffCanvasMenuProps) {
  const navLinkClasses =
    'text-3xl font-semibold transition-colors py-3 block hover:text-off-canvas-accent';

  return (
    <div
      className={`fixed top-0 right-0 h-full bg-off-canvas-background text-off-canvas-foreground z-50 transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} w-full md:w-2/5 shadow-lg`}>
      <div className="flex items-center justify-start p-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="hover:bg-white/10"
        >
          <X className="h-8 w-8" />
          <span className="sr-only">Close menu</span>
        </Button>
      </div>
      <nav className="flex flex-col justify-center h-full pb-20 px-8">
        <div className="flex-grow flex flex-col justify-center">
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
        <div className="mt-8">
            <Separator className="bg-white/20 my-4" />
            <div className="flex items-center gap-4">
                 <Button variant="ghost" size="icon" onClick={toggleTheme} className="text-off-canvas-foreground hover:bg-white/10 hover:text-off-canvas-accent">
                    {currentTheme === 'light' ? <Sun className="h-6 w-6" /> : <Moon className="h-6 w-6" />}
                    <span className="sr-only">Toggle theme</span>
                </Button>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={decreaseFontSize} className="text-off-canvas-foreground hover:bg-white/10 hover:text-off-canvas-accent">
                        <Minus className="h-6 w-6" />
                        <span className="sr-only">Decrease font size</span>
                    </Button>
                     <Button variant="ghost" size="icon" onClick={increaseFontSize} className="text-off-canvas-foreground hover:bg-white/10 hover:text-off-canvas-accent">
                        <Plus className="h-6 w-6" />
                        <span className="sr-only">Increase font size</span>
                    </Button>
                </div>
            </div>
        </div>
      </nav>
    </div>
  );
}
