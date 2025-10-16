'use client';

import Link from 'next/link';
import { MountainIcon, X } from 'lucide-react';
import { useSidebar } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function MobileNav() {
  const { setOpenMobile } = useSidebar();

  const handleLinkClick = () => {
    setOpenMobile(false);
  };

  const navLinkClasses = "text-xl font-semibold transition-colors py-2 block text-center border-b border-sidebar-border/20 hover:text-sidebar-accent-foreground";

  return (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground">
      <div className="flex items-center justify-between border-b border-sidebar-border p-4">
        <Link
          href="#home"
          className="flex items-center gap-2 font-bold text-lg"
          onClick={handleLinkClick}
        >
          <MountainIcon className="h-6 w-6 text-primary" />
          <span>A. Gierczyk</span>
        </Link>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setOpenMobile(false)}
          className="hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        >
          <X className="h-6 w-6" />
          <span className="sr-only">Close menu</span>
        </Button>
      </div>
      <nav className="flex flex-col flex-grow justify-center">
        <Link
          href="#about"
          className={navLinkClasses}
          onClick={handleLinkClick}
        >
          O Mnie
        </Link>
        <Link
          href="#services"
          className={navLinkClasses}
          onClick={handleLinkClick}
        >
          Oferta
        </Link>
        <Link
          href="#contact"
          className={cn(navLinkClasses, "border-b-0")}
          onClick={handleLinkClick}
        >
          Kontakt
        </Link>
      </nav>
      <div className="p-4 text-center text-xs text-sidebar-foreground/50">
        &copy; {new Date().getFullYear()} Aleksandra Gierczyk
      </div>
    </div>
  );
}
