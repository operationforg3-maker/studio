import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Users, HeartHandshake, CheckCircle } from 'lucide-react';

const services = [
  {
    icon: <User className="h-8 w-8 text-primary" />,
    title: 'Dorośli',
    description: 'Psychoterapia indywidualna dla osób dorosłych, które doświadczają problemów relacyjnych, emocjonalnych, są w kryzysie lub pragną rozwoju osobistego.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Młodzież (od 15 r.ż.)',
    description: 'Wsparcie psychoterapeutyczne dla nastolatków w okresie dorastania, pomagające w radzeniu sobie z wyzwaniami emocjonalnymi i społecznymi.',
  },
  {
    icon: <HeartHandshake className="h-8 w-8 text-primary" />,
    title: 'Pary',
    description: 'Terapia dla par, które chcą poprawić komunikację, rozwiązać konflikty i odbudować więź w związku.',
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
          <p className="mt-4 text-lg leading-8 text-muted-foreground max-w-3xl mx-auto">
            Współpraca rozpoczyna się od konsultacji, na której omawiamy przyczyny zgłoszenia oraz trudności, jakich doświadczasz. Ustalamy cele i zasady współpracy, a każdy kontrakt terapeutyczny jest indywidualnie dopasowany do Twoich potrzeb.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="bg-card/80 backdrop-blur-sm border-border/50 text-card-foreground shadow-lg transition-transform hover:scale-105 hover:-translate-y-2">
              <CardHeader className="flex flex-col items-center text-center gap-4">
                {service.icon}
                <CardTitle className="text-xl font-semibold text-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                <p>{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
