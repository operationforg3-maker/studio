
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Users, HeartHandshake, CheckCircle, Info, BookOpen, DollarSign } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';


const specializations = [
  'Leczenie depresji',
  'Pomoc w trudnościach w relacjach',
  'Zaburzenia lękowe i ataki paniki',
  'Zaburzenia osobowości (narcystyczne, borderline)',
  'Terapia traumy',
  'Stres i wypalenie zawodowe',
  'Terapia zaburzeń obsesyjno – kompulsywnych (OCD)',
  'Zaburzenia odżywiania',
  'Uzależnienia od substancji psychoaktywnych oraz zachowania kompulsywne',
  'Terapia osób pochodzących z domów dysfunkcjonalnych (DDA/DDD)',
  'Wsparcie w kryzysowych doświadczeniach życiowych',
  'Praca z niskim poczuciem wartości i poczuciem braku satysfakcji z życia'
];

const targetGroups = [
  {
    icon: <User className="h-8 w-8 text-primary" />,
    title: 'Dorośli',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Młodzi dorośli',
  },
  {
    icon: <HeartHandshake className="h-8 w-8 text-primary" />,
    title: 'Pary',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="relative w-full py-16 sm:py-24 overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline text-foreground">
            Oferta
          </h2>
        </div>
        
        <div className="mt-12">
            <h3 className="text-3xl font-bold text-center text-foreground mb-8">Komu pomagam?</h3>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {targetGroups.map((group) => (
                <Card key={group.title} className="bg-card/80 backdrop-blur-sm border-border/50 text-card-foreground shadow-lg transition-transform hover:scale-105 hover:-translate-y-2 flex flex-col items-center justify-center p-6 rounded-lg">
                  {group.icon}
                  <CardTitle className="mt-4 text-xl font-semibold text-foreground text-center">{group.title}</CardTitle>
                </Card>
              ))}
            </div>
        </div>

        <div className="mt-20">
            <h3 className="text-3xl font-bold text-center text-foreground mb-8">Specjalizacja</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {specializations.map((item, index) => (
                    <Card key={index} className="bg-card/80 backdrop-blur-sm border-border/50 text-card-foreground shadow-lg transition-transform hover:scale-105 hover:-translate-y-2 flex flex-col items-center justify-center p-6 rounded-lg text-center">
                      <CheckCircle className="h-8 w-8 text-primary mb-4" />
                      <p className="text-base font-medium text-foreground">{item}</p>
                    </Card>
                ))}
            </div>
        </div>
        
        <div className="mt-20 max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-foreground mb-8">Jak pracuję?</h3>
           <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>
                <div className="flex items-center gap-3">
                  <Info className="h-6 w-6 text-primary" />
                  <span className="text-xl font-semibold">Podejście i metody pracy</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-lg text-muted-foreground pl-12">
                W pracy terapeutycznej opieram się głównie na koncepcji psychodynamicznej oraz terapii opartej na mentalizacji (MBT – Mentalization Based Treatment). Dbam o poczucie bezpieczeństwa podczas sesji, nie jestem milczącą terapeutką. Integruję różne metody pracy i dostosowuję je do konkretnej osoby.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>
                <div className="flex items-center gap-3">
                  <BookOpen className="h-6 w-6 text-primary" />
                  <span className="text-xl font-semibold">Przebieg terapii</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-lg text-muted-foreground pl-12">
                Nasza współpraca rozpoczyna się od konsultacji, na której omawiamy przyczyny zgłoszenia oraz trudności, jakich doświadczasz. Prowadzę psychoterapię ograniczoną w czasie, oznacza to, że podczas konsultacji podaję dokładny czas trwania procesu psychoterapii. Prowadzę zarówno terapię krótkoterminową (ok. 20 sesji) oraz terapię długoterminową (ponad 40 sesji).
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>
                <div className="flex items-center gap-3">
                  <DollarSign className="h-6 w-6 text-primary" />
                   <span className="text-xl font-semibold">Cennik</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-lg text-muted-foreground pl-12">
                Koszt jednej konsultacji lub sesji psychoterapii wynosi 220 zł.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
           <p className="text-center mt-8 text-lg text-muted-foreground">
             Dbając o wysokie standardy świadczonych usług, stale się rozwijam i regularnie uczęszczam na superwizje u certyfikowanych superwizorów Polskiego Towarzystwa Psychologicznego (PTP).
          </p>
        </div>
      </div>
    </section>
  );
}
