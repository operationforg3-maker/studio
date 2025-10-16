'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu, MountainIcon } from 'lucide-react';

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle navigation menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full max-w-xs bg-background">
        <div className="flex flex-col h-full">
          <div className="border-b p-4">
            <Link
              href="#home"
              className="flex items-center gap-2 font-bold"
              onClick={() => setIsOpen(false)}
            >
              <MountainIcon className="h-6 w-6 text-primary" />
              <span>Aleksandra Gierczyk</span>
            </Link>
          </div>
          <nav className="flex flex-col gap-4 p-4">
            <Link
              href="#about"
              className="text-lg font-medium transition-colors hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              About Me
            </Link>
            <Link
              href="#services"
              className="text-lg font-medium transition-colors hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              Services
            </Link>
            <Link
              href="#contact"
              className="text-lg font-medium transition-colors hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  );
}
