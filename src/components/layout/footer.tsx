import { Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto py-4 flex justify-between items-center text-sm">
        <div className="text-left">
          <p>&copy; {new Date().getFullYear()} <a href="https://goreckx.pl" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">welldone</a>. All rights reserved.</p>
        </div>
        <div className="flex gap-4">
          <a href="tel:+48000000000" className="hover:text-primary transition-colors">
            <Phone className="h-5 w-5" />
            <span className="sr-only">Telefon</span>
          </a>
          <a href="mailto:hello@aleksandrag.com" className="hover:text-primary transition-colors">
            <Mail className="h-5 w-5" />
            <span className="sr-only">Email</span>
          </a>
          <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
            <MapPin className="h-5 w-5" />
            <span className="sr-only">Mapa</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
