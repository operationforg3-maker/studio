
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

interface HeroSectionProps {
  onContactOpen: () => void;
}

export function HeroSection({ onContactOpen }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex items-center justify-center min-h-[calc(100dvh-3.5rem)] w-full py-20 text-foreground overflow-hidden"
    >
      <div className="relative container px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative flex justify-center md:justify-end order-1 md:order-2">
             <div className="relative w-64 h-64 md:w-80 md:h-80">
                <Image
                    src="/pics/a_gierczyk_kolor_hero.jpg"
                    alt="Aleksandra Gierczyk - portret"
                    fill
                    className="object-cover rounded-full"
                />
                <div className="absolute inset-0 rounded-full border-8 border-primary/80 transform group-hover:scale-105 transition-transform duration-300"></div>
             </div>
          </div>
          <div className="text-center md:text-left order-2 md:order-1">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
              Aleksandra Gierczyk
            </h1>
            <p className="mt-2 text-lg font-semibold text-primary">
              psycholog, psychoterapeutka, specjalistka psychoterapii uzależnień
            </p>
            <p className="mt-6 text-md leading-8 text-muted-foreground max-w-lg mx-auto md:mx-0">
                Prowadzę prywatną praktykę w centrum Poznania oraz online.
            </p>
             <p className="mt-2 text-md font-bold text-foreground max-w-lg mx-auto md:mx-0">
                Kontakt: 502 993 944
            </p>
            <div className="mt-8 flex items-center justify-center md:justify-start">
                <Button size="lg" onClick={onContactOpen} className="rounded-full">
                    Umów konsultację <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
