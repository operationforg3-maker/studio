import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function HeroSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-banner');

  return (
    <section
      id="home"
      className="relative flex items-center justify-center min-h-[calc(100dvh-3.5rem)] w-full py-20 text-foreground"
    >
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm"></div>
      <div className="relative container px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl font-headline">
            Pomagam lepiej poznać i zrozumieć siebie.
          </h1>
          <div className="mt-8">
            <p className="text-xl font-semibold text-foreground">Aleksandra Gierczyk</p>
            <p className="mt-2 text-md leading-8 text-muted-foreground max-w-2xl mx-auto">
              Psycholożka. Psychoterapeutka (podejście psychodynamiczne). Certyfikowana specjalistka psychoterapii uzależnień.
            </p>
          </div>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button asChild size="lg">
              <Link href="#contact">
                Umów Konsultację <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
