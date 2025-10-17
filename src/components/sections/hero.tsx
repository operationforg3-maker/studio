import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onContactOpen: () => void;
}

export function HeroSection({ onContactOpen }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex items-center justify-center min-h-[calc(100dvh-3.5rem)] w-full py-20 text-foreground"
    >
      <div className="relative container px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl font-headline">
            Pomagam lepiej poznać i zrozumieć siebie.
          </h1>
          <div className="mt-8">
            <p className="text-xl font-semibold text-foreground">Aleksandra Gierczyk</p>
            <p className="mt-2 text-md leading-8 text-muted-foreground max-w-2xl mx-auto">
              Jestem psycholożką, psychoterapeutką i certyfikowaną specjalistką psychoterapii uzależnień. W praktyce terapeutycznej opieram się głównie na koncepcji psychodynamicznej.
            </p>
          </div>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button size="lg" onClick={onContactOpen}>
                Umów Konsultację <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
