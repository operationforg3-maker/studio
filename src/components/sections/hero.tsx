import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex items-center justify-center min-h-[calc(100dvh-3.5rem)] w-full py-20"
    >
      <div className="container px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl font-headline">
            Guidance Towards a Balanced and Fulfilling Life
          </h1>
          <p className="mt-6 text-xl leading-8 text-muted-foreground max-w-2xl mx-auto">
            Welcome. I'm Aleksandra Gierczyk, a dedicated psychologist committed to providing a
            safe, empathetic, and confidential space for your personal growth.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button asChild size="lg">
              <Link href="#contact">
                Skontaktuj się <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
