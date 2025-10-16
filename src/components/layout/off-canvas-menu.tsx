'use client';

import Link from 'next/link';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface OffCanvasMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OffCanvasMenu({ isOpen, onClose }: OffCanvasMenuProps) {
  const navLinkClasses =
    'text-2xl font-semibold transition-colors py-3 block text-center hover:text-off-canvas-accent';

  return (
    <div
      className={`fixed top-0 right-0 h-full bg-off-canvas-background text-off-canvas-foreground z-50 transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} w-full md:w-2/5 shadow-lg`}>
      <div className="flex items-center justify-between border-b border-white/20 p-4">
        <span className="font-bold text-lg">Menu</span>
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
      <nav className="flex flex-col justify-center mt-8">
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
      </nav>
    </div>
  );
}
