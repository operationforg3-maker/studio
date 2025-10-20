
'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Phone } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface HeroSectionProps {
  onContactOpen: () => void;
}

export function HeroSection({ onContactOpen }: HeroSectionProps) {
  const heroImage = PlaceHolderImages.find(p => p.id === 'aleksandra-portrait');

  return (
    <section
      id="home"
      className="relative flex items-center justify-center min-h-[calc(100dvh-3.5rem)] w-full py-20 text-foreground overflow-hidden"
    >
      <div className="relative container mx-auto px-4 z-10 max-w-7xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative flex justify-center md:justify-end order-1 md:order-1">
             <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 group">
                <div className="absolute -inset-2.5 bg-gradient-to-br from-primary to-secondary opacity-75 blur rounded-full group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                <div className="relative w-full h-full bg-background rounded-full p-2 shadow-lg">
                  {heroImage && <Image
                      src={heroImage.imageUrl}
                      alt={heroImage.description}
                      fill
                      className="object-cover rounded-full object-[50%_25%]"
                      sizes="(max-width: 768px) 60vw, 33vw"
                      data-ai-hint={heroImage.imageHint}
                      priority
                  />}
                </div>
             </div>
          </div>
          <div className="text-center md:text-left order-2 md:order-2 md:pl-8">
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl font-headline">
              <span className="block text-3xl sm:text-4xl lg:text-5xl font-light tracking-[0.2em] uppercase">Aleksandra</span>
              <span className="block font-black text-5xl sm:text-6xl lg:text-7xl">Gierczyk</span>
            </h1>
            <div className="mt-4 space-y-2">
              <p className="text-xl font-semibold text-primary sm:text-2xl">
                psycholog, <br /> psychoterapeutka, <br />specjalistka psychoterapii uzależnień
              </p>
              <p className="mt-4 text-lg leading-8 text-muted-foreground max-w-lg mx-auto md:mx-0">
                  Prowadzę prywatną praktykę w centrum Poznania oraz online.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-4">
                <Button size="lg" onClick={onContactOpen} className="rounded-md">
                    Umów konsultację <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <a href="tel:+48502993944">
                  <Button size="lg" variant="outline" className="rounded-md">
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
