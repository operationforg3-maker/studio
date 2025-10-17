import Image from 'next/image';

export function AboutSection() {
  return (
    <section id="about" className="relative w-full py-16 sm:py-24 overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline text-foreground text-center mb-12">
            O mnie
          </h2>
          <div className="clearfix text-lg leading-8 text-muted-foreground space-y-4">
            <div className="relative aspect-[4/5] w-full max-w-xs sm:w-1/3 rounded-lg overflow-hidden shadow-2xl float-left mr-6 mb-4">
              <Image
                src="/pics/a_gierczyk_kolor_hero.jpg"
                alt="Aleksandra Gierczyk - portret"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-top"
              />
            </div>
            <p>
              Nazywam się Aleksandra Gierczyk. Jestem psycholożką, psychoterapeutką i certyfikowaną specjalistką psychoterapii uzależnień. Ukończyłam studia magisterskie – psychologię na Uniwersytecie im. Adama Mickiewicza w Poznaniu (specjalność: psychoterapia zaburzeń psychicznych, psychologia zdrowia i choroby).
            </p>
            <p>
              Jestem absolwentką czteroletniego Studium Psychoterapii oraz dwuletniej Szkoły Psychoterapii Grupowej w Laboratorium Psychoedukacji w Warszawie (ośrodek szkolący, rekomendowany przez Sekcję Psychoterapii Polskiego Towarzystwa Psychologicznego oraz atestowany przez Sekcję Naukową Psychoterapii Polskiego Towarzystwa Psychiatrycznego).
            </p>

            <div className="relative aspect-video w-full max-w-xs sm:w-2/5 rounded-lg overflow-hidden shadow-2xl float-right ml-6 mb-4">
              <Image
                src="/pics/Gabinet.jpeg"
                alt="Gabinet psychoterapeutyczny"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <p>
              Ponadto ukończyłam Studium Terapii Uzależnień, które przygotowało mnie do pracy z osobami uzależnionymi i rodzinami osób uzależnionych. Moje kwalifikacje potwierdza, uzyskany w 2019r., certyfikat specjalisty psychoterapii uzależnień, wydany przez Krajowe Biuro do Spraw Przeciwdziałania Narkomanii (nr certyfikatu: SP/1649/2019).
            </p>
             <p>
              Doświadczenie zawodowe zdobywałam w następujących placówkach: Klinika Psychiatrii Dorosłych Uniwersytetu Medycznego w Poznaniu, Poradnia Leczenia Uzależnień MONAR w Poznaniu, Ośrodek dla osób uzależnionych w Nowym Dworku, Wojewódzki Ośrodek Terapii Uzależnień w Toruniu, Fundacja Czas Kobiet.
            </p>
            <p>
              W pracy terapeutycznej opieram się głównie na koncepcji psychodynamicznej oraz terapii opartej na mentalizacji (MBT – Mentalization Based Treatment). Dbając o wysokie standardy świadczonych usług, stale się rozwijam i regularnie uczęszczam na superwizje u certyfikowanych superwizorów Polskiego Towarzystwa Psychologicznego (PTP).
            </p>
            <p>
             Pracuję z osobami, które zgłaszają się z powodu sytuacji kryzysowej, doświadczają poczucia braku satysfakcji z życia, mają trudność w nawiązaniu i utrzymaniu bliskich relacji, niestabilne poczucie własnej wartości, reagują silnymi emocjami, doświadczają nagłych, trudnych sytuacji, z którymi nie mogą sobie poradzić, chcą lepiej poznać i zrozumieć siebie. Pomagam osobom zmagającym się z różnymi zaburzeniami psychicznymi – PTSD, zaburzenia depresyjne, zaburzenia lękowe, zaburzenia osobowości (m.in. narcystyczne, borderline).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
