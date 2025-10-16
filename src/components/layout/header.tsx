import Link from 'next/link';
import { MobileNav } from './mobile-nav';
import { MountainIcon } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="#home" className="flex items-center gap-2 font-bold" aria-label="Home">
          <MountainIcon className="h-6 w-6 text-primary" />
          <span className="hidden sm:inline">Aleksandra Gierczyk</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link href="#about" className="transition-colors hover:text-primary">
            About Me
          </Link>
          <Link href="#services" className="transition-colors hover:text-primary">
            Services
          </Link>
          <Link href="#contact" className="transition-colors hover:text-primary">
            Contact
          </Link>
        </nav>
        <div className="md:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
