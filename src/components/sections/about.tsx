
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Info, BookOpen, DollarSign, ArrowDown } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

export function AboutSection() {
  const officeImage = PlaceHolderImages.find(p => p.id === 'gabinet-photo');
  const wyksztalcenieImage = PlaceHolderImages.find(p => p.id === 'wyksztalcenie-photo');
  const textHoverClass = 'transition-colors hover:text-foreground/80';

  return (
    <section id="about" className="relative w-full pt-0 pb-16 sm:pb-24 overflow-hidden">
      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline text-foreground text-center mb-4">
            O mnie
          </h2>
          <div className="text-center mb-12">
             <a href="#about-content" className="inline-block animate-bounce">
                <ArrowDown className="h-8 w-8 text-primary" />
                <span className="sr-only">Przewiń w dół</span>
              </a>
          </div>
          <div id="about-content" className="text-lg leading-8 text-muted-foreground space-y-12">
            
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4 text-left">
                  <p className={textHoverClass}>W pracy terapeutycznej opieram się głównie na <strong>koncepcji psychodynamicznej</strong> oraz <strong>terapii opartej na mentalizacji</strong> (MBT – Mentalization Based Treatment).</p>
                  <p className={textHoverClass}>Dbam o poczucie bezpieczeństwa podczas sesji, nie jestem milczącą terapeutką. Integruję różne metody pracy i dostosowuję je do konkretnej osoby.</p>
                  <p className={textHoverClass}>Nasza współpraca rozpoczyna się od konsultacji, na której omawiamy przyczyny zgłoszenia oraz trudności, jakich doświadczasz. Prowadzę psychoterapię ograniczoną w czasie, co oznacza, że podczas konsultacji podaję dokładny czas trwania procesu.</p>
                  <p className={textHoverClass}>Prowadzę zarówno terapię <strong>krótkoterminową</strong> (ok. 20 sesji), jak i <strong>długoterminową</strong> (ponad 40 sesji).</p>
                  <p className={textHoverClass}>Dbając o wysokie standardy świadczonych usług, stale się rozwijam i regularnie uczęszczam na superwizje u certyfikowanych superwizorów <strong>Polskiego Towarzystwa Psychologicznego</strong> (PTP).</p>
              </div>
               <div className="flex justify-center">
                 <div className="relative w-64 h-64 md:w-80 md:h-80 group">
                    <div className="absolute -inset-2.5 bg-gradient-to-br from-primary to-secondary opacity-75 blur rounded-full group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                     <div className="relative w-full h-full bg-background rounded-full p-2 shadow-lg">
                      {officeImage && <Image
                        src={officeImage.imageUrl}
                        alt={officeImage.description}
                        fill
                        sizes="(max-width: 768px) 60vw, 33vw"
                        className="object-cover rounded-full"
                        data-ai-hint={officeImage.imageHint}
                      />}
                    </div>
                  </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="flex justify-center order-last md:order-first">
                 <div className="relative w-64 h-64 md:w-80 md:h-80 group">
                    <div className="absolute -inset-2.5 bg-gradient-to-br from-primary to-secondary opacity-75 blur rounded-full group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                     <div className="relative w-full h-full bg-background rounded-full p-2 shadow-lg">
                      {wyksztalcenieImage && <Image
                        src={wyksztalcenieImage.imageUrl}
                        alt={wyksztalcenieImage.description}
                        fill
                        sizes="(max-width: 768px) 60vw, 33vw"
                        className="object-cover object-top rounded-full"
                        data-ai-hint={wyksztalcenieImage.imageHint}
                      />}
                    </div>
                  </div>
              </div>
              <div className="md:col-span-1 space-y-4">
                <h3 className="text-2xl font-semibold text-foreground">Wykształcenie</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li className={textHoverClass}>Studia magisterskie – <strong>psychologia</strong> na Uniwersytecie im. Adama Mickiewicza w Poznaniu (specjalność: psychoterapia zaburzeń psychicznych, psychologia zdrowia i choroby).</li>
                  <li className={textHoverClass}>4-letnie Studium Psychoterapii oraz 2-letnia Szkoła Psychoterapii Grupowej w <strong>Laboratorium Psychoedukacji</strong> w Warszawie.</li>
                   <li className={textHoverClass}>W trakcie zaawansowanego szkolenia z zakresu terapii MBT: <strong>Akademia Mentalizacji</strong> Anny Król-Kuczkowskiej (2025-2026).</li>
                  <li className={textHoverClass}>Studium Terapii Uzależnień i certyfikat <strong>specjalisty psychoterapii uzależnień</strong> (nr: SP/1649/2019).</li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-foreground">Staże kliniczne i doświadczenie</h3>
              <p className={cn(textHoverClass, 'mb-4')}>
                Staż kliniczny odbyłam w Klinice Psychiatrii Dorosłych Uniwersytetu Medycznego w Poznaniu, Ośrodku dla osób uzależnionych w Nowym Dworku oraz w Wojewódzkim Ośrodku Terapii Uzależnień w Toruniu.
              </p>
              <p className={textHoverClass}>
                Doświadczenie zawodowe zdobywałam, pracując w Poradni Leczenia Uzależnień <strong>MONAR</strong> w Poznaniu (od 2016r.). Od 2019r. jestem związana z fundacjami pomagającymi kobietom, które doświadczają przemocy – początkowo w <strong>Centrum Praw Kobiet</strong>, a od 2023r. w <strong>Fundacji Czas Kobiet</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
