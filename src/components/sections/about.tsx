
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Info, BookOpen, DollarSign, ArrowDown } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="relative w-full pt-0 pb-16 sm:pb-24 overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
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
                  <p>W pracy terapeutycznej opieram się głównie na <strong>koncepcji psychodynamicznej</strong> oraz <strong>terapii opartej na mentalizacji</strong> (MBT – Mentalization Based Treatment).</p>
                  <p>Dbam o poczucie bezpieczeństwa podczas sesji, nie jestem milczącą terapeutką. Integruję różne metody pracy i dostosowuję je do konkretnej osoby.</p>
                  <p>Nasza współpraca rozpoczyna się od konsultacji, na której omawiamy przyczyny zgłoszenia oraz trudności, jakich doświadczasz. Prowadzę psychoterapię ograniczoną w czasie, co oznacza, że podczas konsultacji podaję dokładny czas trwania procesu.</p>
                  <p>Prowadzę zarówno terapię <strong>krótkoterminową</strong> (ok. 20 sesji), jak i <strong>długoterminową</strong> (ponad 40 sesji).</p>
                  <p>Dbając o wysokie standardy świadczonych usług, stale się rozwijam i regularnie uczęszczam na superwizje u certyfikowanych superwizorów <strong>Polskiego Towarzystwa Psychologicznego</strong> (PTP).</p>
              </div>
               <div className="md:col-span-1">
                 <div className="relative w-full aspect-[4/3] max-w-md mx-auto group">
                    <div className="absolute -inset-2 bg-card/80 backdrop-blur-sm rounded-lg transform rotate-3 group-hover:rotate-0 transition-transform duration-300"></div>
                     <div className="absolute -inset-1 bg-card/80 backdrop-blur-sm rounded-lg transform -rotate-2 group-hover:rotate-0 transition-transform duration-300"></div>
                    <div className="relative aspect-[4/3] bg-background rounded-lg p-2 shadow-lg">
                      <Image
                        src="/pics/Gabinet.jpeg"
                        alt="Zdjęcie gabinetu terapeutycznego"
                        fill
                        sizes="(max-width: 640px) 80vw, (max-width: 768px) 50vw, 33vw"
                        className="object-cover rounded-md"
                        data-ai-hint="therapy office"
                      />
                    </div>
                  </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="md:col-span-1">
                 <div className="relative w-full aspect-[4/5] max-w-xs mx-auto group">
                    <div className="absolute -inset-2 bg-card/80 backdrop-blur-sm rounded-lg transform rotate-3 group-hover:rotate-0 transition-transform duration-300"></div>
                     <div className="absolute -inset-1 bg-card/80 backdrop-blur-sm rounded-lg transform -rotate-2 group-hover:rotate-0 transition-transform duration-300"></div>
                    <div className="relative aspect-[4/5] bg-background rounded-lg p-2 shadow-lg">
                      <Image
                        src="/pics/a_gierczyk_kolor_hero.jpg"
                        alt="Aleksandra Gierczyk - portret"
                        fill
                        sizes="(max-width: 640px) 80vw, (max-width: 768px) 50vw, 33vw"
                        className="object-cover object-top rounded-md"
                      />
                    </div>
                  </div>
              </div>
              <div className="md:col-span-1 space-y-4">
                <h3 className="text-2xl font-semibold text-foreground">Wykształcenie</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Studia magisterskie – <strong>psychologia</strong> na Uniwersytecie im. Adama Mickiewicza w Poznaniu (specjalność: psychoterapia zaburzeń psychicznych, psychologia zdrowia i choroby).</li>
                  <li>4-letnie Studium Psychoterapii oraz 2-letnia Szkoła Psychoterapii Grupowej w <strong>Laboratorium Psychoedukacji</strong> w Warszawie.</li>
                   <li>W trakcie zaawansowanego szkolenia z zakresu terapii MBT: <strong>Akademia Mentalizacji</strong> Anny Król-Kuczkowskiej (2025-2026).</li>
                  <li>Studium Terapii Uzależnień i certyfikat <strong>specjalisty psychoterapii uzależnień</strong> (nr: SP/1649/2019).</li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-foreground">Staże kliniczne i doświadczenie</h3>
              <p className="mb-4">
                Staż kliniczny odbyłam w Klinice Psychiatrii Dorosłych Uniwersytetu Medycznego w Poznaniu, Ośrodku dla osób uzależnionych w Nowym Dworku oraz w Wojewódzkim Ośrodku Terapii Uzależnień w Toruniu.
              </p>
              <p>
                Doświadczenie zawodowe zdobywałam, pracując w Poradni Leczenia Uzależnień <strong>MONAR</strong> w Poznaniu (od 2016r.). Od 2019r. jestem związana z fundacjami pomagającymi kobietom, które doświadczają przemocy – początkowo w <strong>Centrum Praw Kobiet</strong>, a od 2023r. w <strong>Fundacji Czas Kobiet</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
