import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function AboutSection() {
  const portraitImage = PlaceHolderImages.find((img) => img.id === 'aleksandra-portrait');

  return (
    <section id="about" className="relative w-full py-16 sm:py-24 overflow-hidden">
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
              Nazywam się Aleksandra Gierczyk. Jestem psycholożką, psychoterapeutką i certyfikowaną specjalistką psychoterapii uzależnień. Ukończyłam studia magisterskie – psychologię na Uniwersytecie im. Adama Mickiewicza w Poznaniu (specjalność: psychoterapia zaburzeń psychicznych, psychologia zdrowia i choroby). Jestem absolwentką czteroletniego Studium Psychoterapii oraz dwuletniej Szkoły Psychoterapii Grupowej w Laboratorium Psychoedukacji w Warszawie.
            </p>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Doświadczenie zawodowe zdobywałam m.in. w Klinice Psychiatrii Dorosłych w Poznaniu, Poradni MONAR, czy Wojewódzkim Ośrodku Terapii Uzależnień w Toruniu. W pracy opieram się głównie na koncepcji psychodynamicznej oraz terapii opartej na mentalizacji (MBT). Swoją pracę poddaję regularnej superwizji. Pomagam osobom zmagającym się z depresją, lękiem, zaburzeniami osobowości, PTSD, a także tym w kryzysie i pragnącym lepiej zrozumieć siebie.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
