import Image from 'next/image';

export function AboutSection() {
  return (
    <section id="about" className="relative w-full py-16 sm:py-24 overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline text-foreground text-center mb-12">
            O mnie
          </h2>
          <div className="clearfix text-lg leading-8 text-muted-foreground space-y-8">
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-1">
                 <div className="relative aspect-[4/5] w-full max-w-xs sm:w-full rounded-lg overflow-hidden shadow-2xl mx-auto">
                    <Image
                      src="/pics/a_gierczyk_kolor_hero.jpg"
                      alt="Aleksandra Gierczyk - portret"
                      fill
                      sizes="(max-width: 640px) 80vw, (max-width: 768px) 50vw, 33vw"
                      className="object-cover object-top"
                    />
                  </div>
              </div>
              <div className="md:col-span-2">
                <h3 className="text-2xl font-semibold text-foreground mb-4">Wykształcenie</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Ukończyłam studia magisterskie – psychologię na Uniwersytecie im. Adama Mickiewicza w Poznaniu (specjalność: psychoterapia zaburzeń psychicznych, psychologia zdrowia i choroby).</li>
                  <li>Jestem absolwentką 4-letniego Studium Psychoterapii oraz 2-letniej Szkoły Psychoterapii Grupowej w Laboratorium Psychoedukacji w Warszawie (ośrodek szkolący, rekomendowany przez Sekcję Psychoterapii Polskiego Towarzystwa Psychologicznego oraz atestowany przez Sekcję Naukową Psychoterapii Polskiego Towarzystwa Psychiatrycznego).</li>
                   <li>Jestem w trakcie zaawansowanego szkolenia z zakresu terapii MBT: Akademia Mentalizacji Anny Król-Kuczkowskiej (2025-2026).</li>
                  <li>Ukończyłam Studium Terapii Uzależnień, które przygotowało mnie do pracy z osobami uzależnionymi i rodzinami osób uzależnionych. Moje kwalifikacje potwierdza, uzyskany w 2019r., certyfikat specjalisty psychoterapii uzależnień, wydany przez Krajowe Biuro do Spraw Przeciwdziałania Narkomanii (nr certyfikatu: SP/1649/2019).</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-foreground mt-12 mb-4">Staże kliniczne i doświadczenie</h3>
                <div className="relative aspect-video w-full max-w-md rounded-lg overflow-hidden shadow-2xl float-right ml-6 mb-4">
                  <Image
                    src="/pics/Gabinet.jpeg"
                    alt="Gabinet psychoterapeutyczny"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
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
