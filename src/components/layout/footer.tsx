import { Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-foreground text-muted-foreground">
      <div className="container mx-auto py-2 flex justify-between items-center text-xs">
        <div className="text-left">
          <p>&copy; {new Date().getFullYear()} <a href="https://goreckx.pl" target="_blank" rel="noopener noreferrer" className="hover:text-primary">welldone</a>. All rights reserved.</p>
        </div>
        <div className="flex gap-4">
          <a href="tel:+48502993944" className="hover:text-primary transition-colors">
            <Phone className="h-4 w-4" />
            <span className="sr-only">Telefon</span>
          </a>
          <a href="mailto:psycholog@aleksandra-gierczyk.pl" className="hover:text-primary transition-colors">
            <Mail className="h-4 w-4" />
            <span className="sr-only">Email</span>
          </a>
          <a href="https://www.google.com/maps/search/?api=1&query=Plac+Wolno%C5%9Bci+6,+Pozna%C5%84" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
            <MapPin className="h-4 w-4" />
            <span className="sr-only">Mapa</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
