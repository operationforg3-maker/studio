
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Users, HeartHandshake, CheckCircle, Info, BookOpen, DollarSign, BrainCircuit, ShieldAlert, HeartCrack, Flame, Scale, Users2, LifeBuoy, TrendingUp, Group, ArrowDown, Repeat, UtensilsCrossed } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';


const specializations = [
  { text: 'Leczenie depresji', icon: <BrainCircuit className="h-8 w-8 text-primary" /> },
  { text: 'Pomoc w trudnościach w relacjach', icon: <HeartHandshake className="h-8 w-8 text-primary" /> },
  { text: 'Zaburzenia lękowe i ataki paniki', icon: <ShieldAlert className="h-8 w-8 text-primary" /> },
  { text: 'Zaburzenia osobowości', icon: <Users2 className="h-8 w-8 text-primary" /> },
  { text: 'Terapia traumy', icon: <HeartCrack className="h-8 w-8 text-primary" /> },
  { text: 'Stres i wypalenie zawodowe', icon: <Flame className="h-8 w-8 text-primary" /> },
  { text: 'Terapia OCD', icon: <Repeat className="h-8 w-8 text-primary" /> },
  { text: 'Zaburzenia odżywiania', icon: <UtensilsCrossed className="h-8 w-8 text-primary" /> },
  { text: 'Uzależnienia', icon: <Flame className="h-8 w-8 text-primary" /> },
  { text: 'Terapia DDA/DDD', icon: <Group className="h-8 w-8 text-primary" /> },
  { text: 'Wsparcie w kryzysach życiowych', icon: <LifeBuoy className="h-8 w-8 text-primary" /> },
  { text: 'Niskie poczucie własnej wartości', icon: <TrendingUp className="h-8 w-8 text-primary" /> },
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
    <section id="services" className="relative w-full pt-0 pb-16 sm:pb-24 overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline text-foreground text-center mb-4">
            Oferta
        </h2>
        <div className="text-center mb-12">
            <a href="#services-content" className="inline-block animate-bounce">
              <ArrowDown className="h-8 w-8 text-primary" />
              <span className="sr-only">Przewiń w dół</span>
            </a>
        </div>
        
        <div id="services-content" className="mt-12">
            <h3 className="text-3xl font-bold text-center text-foreground mb-8">Komu pomagam?</h3 >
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
                      {item.icon}
                      <p className="text-base font-medium text-foreground mt-4">{item.text}</p>
                    </Card>
                ))}
            </div>
        </div>
        
        <div className="mt-24">
           <div className="max-w-4xl mx-auto rounded-xl p-8 sm:p-12">
            <h3 className="text-3xl font-bold text-center text-foreground mb-4">Cennik</h3>
            <div className="text-center">
              <div className="flex items-center justify-center gap-3 text-xl font-semibold text-muted-foreground">
                <p className="m-0">
                  Koszt jednej konsultacji lub sesji psychoterapii: <span className="font-bold text-2xl ml-2 whitespace-nowrap text-foreground/80">220 zł</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
