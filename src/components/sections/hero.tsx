
'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Phone } from 'lucide-react';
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
        <div className="grid md:grid-cols-2 gap-2 items-center">
          <div className="relative flex justify-center md:justify-end order-1 md:order-1">
             <div className="relative w-64 h-64 md:w-80 md:h-80 group">
                <Image
                    src="/pics/a_gierczyk_kolor_hero.jpg"
                    alt="Aleksandra Gierczyk - portret"
                    fill
                    className="object-cover rounded-full shadow-2xl"
                    sizes="(max-width: 768px) 60vw, 30vw"
                />
                <div className="absolute inset-0 rounded-full border-8 border-primary/80 transform group-hover:scale-105 transition-transform duration-300"></div>
             </div>
          </div>
          <div className="text-center md:text-left order-2 md:order-2">
            <h1 className="text-5xl lg:text-6xl font-headline tracking-tight text-foreground">
              <span className="block text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-widest uppercase">Aleksandra</span>
              <span className="block font-black">Gierczyk</span>
            </h1>
            <p className="mt-2 text-xl font-semibold text-primary sm:text-2xl">
              psycholog, <br />
              psychoterapeutka, <br />
              specjalistka psychoterapii uzależnień
            </p>
            <p className="mt-4 text-lg leading-8 text-muted-foreground max-w-lg mx-auto md:mx-0">
                Prowadzę prywatną praktykę w centrum Poznania oraz online.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-4">
                <Button size="lg" onClick={onContactOpen} className="rounded-lg">
                    Umów konsultację <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <a href="tel:+48502993944">
                  <Button size="lg" variant="outline" className="rounded-lg">
                      <Phone className="mr-2 h-5 w-5" /> 502 993 944
                  </Button>
                </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
