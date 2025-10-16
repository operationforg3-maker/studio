'use client';

import Link from 'next/link';
import { MountainIcon, X } from 'lucide-react';
import { useSidebar } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';

export function MobileNav() {
  const { setOpenMobile } = useSidebar();

  const handleLinkClick = () => {
    setOpenMobile(false);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between border-b p-4">
        <Link
          href="#home"
          className="flex items-center gap-2 font-bold"
          onClick={handleLinkClick}
        >
          <MountainIcon className="h-6 w-6 text-primary" />
          <span>Aleksandra Gierczyk</span>
        </Link>
        <Button variant="ghost" size="icon" onClick={() => setOpenMobile(false)}>
          <X className="h-6 w-6" />
          <span className="sr-only">Close menu</span>
        </Button>
      </div>
      <nav className="flex flex-col gap-4 p-4">
        <Link
          href="#about"
          className="text-lg font-medium transition-colors hover:text-primary"
          onClick={handleLinkClick}
        >
          O Mnie
        </Link>
        <Link
          href="#services"
          className="text-lg font-medium transition-colors hover:text-primary"
          onClick={handleLinkClick}
        >
          Oferta
        </Link>
        <Link
          href="#contact"
          className="text-lg font-medium transition-colors hover:text-primary"
          onClick={handleLinkClick}
        >
          Kontakt
        </Link>
      </nav>
    </div>
  );
}
