
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Info, BookOpen, DollarSign } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="relative w-full py-16 sm:py-24 overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline text-foreground text-center mb-12">
            O mnie
          </h2>
          <div className="text-lg leading-8 text-muted-foreground space-y-12">
            
            <div className="space-y-4 text-center">
                <p>W pracy terapeutycznej opieram się głównie na koncepcji psychodynamicznej oraz terapii opartej na mentalizacji (MBT – Mentalization Based Treatment). Dbani o poczucie bezpieczeństwa podczas sesji, nie jestem milczącą terapeutką. Integruję różne metody pracy i dostosowuję je do konkretnej osoby.</p>
                <p>Nasza współpraca rozpoczyna się od konsultacji, na której omawiamy przyczyny zgłoszenia oraz trudności, jakich doświadczasz. Prowadzę psychoterapię ograniczoną w czasie, oznacza to, że podczas konsultacji podaję dokładny czas trwania procesu psychoterapii. Prowadzę zarówno terapię krótkoterminową (ok 20 sesji) oraz terapię długoterminową (ponad 40 sesji).</p>
                <p>Dbając o wysokie standardy świadczonych usług, stale się rozwijam i regularnie uczęszczam na superwizje u certyfikowanych superwizorów Polskiego Towarzystwa Psychologicznego (PTP).</p>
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
                  <li>Ukończyłam studia magisterskie – psychologię na Uniwersytecie im. Adama Mickiewicza w Poznaniu (specjalność: psychoterapia zaburzeń psychicznych, psychologia zdrowia i choroby).</li>
                  <li>Jestem absolwentką 4-letniego Studium Psychoterapii oraz 2-letniej Szkoły Psychoterapii Grupowej w Laboratorium Psychoedukacji w Warszawie (ośrodek szkolący, rekomendowany przez Sekcję Psychoterapii Polskiego Towarzystwa Psychologicznego oraz atestowany przez Sekcję Naukową Psychoterapii Polskiego Towarzystwa Psychiatrycznego).</li>
                </ul>
              </div>
            </div>

             <div className="space-y-4">
                <ul className="list-disc pl-5 space-y-2">
                   <li>Jestem w trakcie zaawansowanego szkolenia z zakresu terapii MBT: Akademia Mentalizacji Anny Król-Kuczkowskiej (2025-2026).</li>
                  <li>Ukończyłam Studium Terapii Uzależnień, które przygotowało mnie do pracy z osobami uzależnionymi i rodzinami osób uzależnionych. Moje kwalifikacje potwierdza, uzyskany w 2019r., certyfikat specjalisty psychoterapii uzależnień, wydany przez Krajowe Biuro do Spraw Przeciwdziałania Narkomanii (nr certyfikatu: SP/1649/2019).</li>
                </ul>
              </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-foreground">Staże kliniczne i doświadczenie</h3>
                <div className="relative w-full max-w-md aspect-video float-right ml-6 mb-4 group hidden md:block">
                    <div className="absolute -inset-2 bg-card/80 backdrop-blur-sm rounded-lg transform rotate-3 group-hover:rotate-0 transition-transform duration-300"></div>
                     <div className="absolute -inset-1 bg-card/80 backdrop-blur-sm rounded-lg transform -rotate-2 group-hover:rotate-0 transition-transform duration-300"></div>
                    <div className="relative bg-background rounded-lg p-2 shadow-lg h-full">
                      <Image
                        src="/pics/Gabinet.jpeg"
                        alt="Gabinet psychoterapeutyczny"
                        fill
                        sizes="(max-width: 768px) 100vw, 40vw"
                        className="object-cover rounded-md"
                      />
                    </div>
                </div>
              <p className="mb-4">
                Staż kliniczny odbyłam w Klinice Psychiatrii Dorosłych Uniwersytetu Medycznego w Poznaniu, Ośrodku dla osób uzależnionych w Nowym Dworku, oraz w Wojewódzkim Ośrodku Terapii Uzależnień w Toruniu.
              </p>
              <p>
                Doświadczenie zawodowe zdobywałam w trakcie pracy w Poradni Leczenia Uzależnień MONAR w Poznaniu, w której pracuję od 2016r. Od 2019r. jestem związana z fundacjami pomagającymi kobietom, które doświadczają przemocy, początkowo w Centrum Praw Kobiet, a od 2023r. w Fundacji Czas Kobiet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
