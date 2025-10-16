import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function AboutSection() {
  const portraitImage = PlaceHolderImages.find((img) => img.id === 'aleksandra-portrait');

  return (
    <section id="about" className="relative w-full py-16 sm:py-24 bg-secondary text-secondary-foreground overflow-hidden">
       <div className="absolute top-0 left-0 w-32 h-32 bg-primary/10 rounded-full -translate-x-1/2 -translate-y-1/2 transition-transform duration-500 hover:scale-125"></div>
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-primary/10 rounded-full translate-x-1/2 translate-y-1/2 transition-transform duration-500 hover:scale-125"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-2 relative aspect-[4/5] rounded-lg overflow-hidden shadow-2xl">
            {portraitImage && (
              <Image
                src={portraitImage.imageUrl}
                alt={portraitImage.description}
                fill
                className="object-cover"
                data-ai-hint={portraitImage.imageHint}
              />
            )}
          </div>
          <div className="md:col-span-3">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline text-foreground">
              O Mnie
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              With over a decade of experience in clinical psychology, I specialize in helping individuals navigate life's challenges. My approach is rooted in compassion, evidence-based practices, and a collaborative partnership with my clients. I believe that everyone has the capacity for change and growth, and my role is to provide the support and tools to facilitate that journey.
            </p>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              I hold a Master's degree in Clinical Psychology and am trained in various therapeutic modalities, including Cognitive Behavioral Therapy (CBT), mindfulness-based stress reduction, and psychodynamic therapy. This allows me to tailor my approach to your unique needs and goals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
