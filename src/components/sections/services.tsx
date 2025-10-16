import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BrainCircuit, Users, HeartHandshake } from 'lucide-react';

const services = [
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Individual Therapy',
    description: 'One-on-one sessions to explore your thoughts, feelings, and behaviors in a confidential setting.',
  },
  {
    icon: <HeartHandshake className="h-8 w-8 text-primary" />,
    title: 'Couples Counseling',
    description: 'Support for partners to improve communication, resolve conflicts, and strengthen their relationship.',
  },
  {
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    title: 'Cognitive Behavioral Therapy (CBT)',
    description: 'A practical, goal-oriented approach to identify and change destructive thinking patterns and behaviors.',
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
          <p className="mt-4 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto">
            I offer a range of services designed to meet your specific needs and support you on your path to wellness.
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
