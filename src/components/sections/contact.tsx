
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Mail, Send, CalendarIcon, Phone, MapPin } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Imię i nazwisko musi mieć co najmniej 2 znaki.' }),
  email: z.string().email({ message: 'Proszę podać prawidłowy adres e-mail.' }),
  phone: z.string().optional(),
  service: z.string({ required_error: 'Proszę wybrać rodzaj usługi.' }),
  preferredDate: z.date({ required_error: 'Proszę wybrać preferowaną datę.' }),
  preferredTime: z.string({ required_error: 'Proszę wybrać preferowaną porę.' }),
  message: z.string().min(10, { message: 'Wiadomość musi mieć co najmniej 10 znaków.' }),
});

interface ContactSectionProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function ContactSection({ isOpen, onOpenChange }: ContactSectionProps) {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      message: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: 'Wiadomość Wysłana!',
      description: 'Dziękuję za kontakt. Odpowiem najszybciej jak to możliwe.',
    });
    form.reset();
    onOpenChange(false);
  }

  return (
    <section id="contact" className="relative w-full py-16 sm:py-24 overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-xl">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline">
              Kontakt
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Masz pytanie lub chcesz umówić się na konsultację? Wypełnij formularz lub skorzystaj z danych kontaktowych.
            </p>
            <div className="mt-8 space-y-4 text-lg">
                <div className="flex items-center gap-4">
                    <MapPin className="h-6 w-6 text-primary flex-shrink-0" />
                    <a href="https://www.google.com/maps/search/?api=1&query=Plac+Wolno%C5%9Bci+6,+Pozna%C5%84" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors">
                        Plac Wolności 6/123, 61-738 Poznań
                    </a>
                </div>
                <div className="flex items-center gap-4">
                    <Mail className="h-6 w-6 text-primary flex-shrink-0" />
                    <a href="mailto:alekssandra.gierczyk@gmail.com" className="text-foreground hover:text-primary transition-colors">
                        alekssandra.gierczyk@gmail.com
                    </a>
                </div>
                <div className="flex items-center gap-4">
                    <Phone className="h-6 w-6 text-primary flex-shrink-0" />
                    <a href="tel:+48502993944" className="text-foreground hover:text-primary transition-colors">
                        +48 502 993 944
                    </a>
                </div>
            </div>

            <Dialog open={isOpen} onOpenChange={onOpenChange}>
              <DialogTrigger asChild>
                <Button size="lg" className="mt-10 rounded-md">
                  <Send className="mr-2 h-4 w-4" />
                  Umów Konsultację
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Umów Konsultację</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Imię i nazwisko</FormLabel>
                          <FormControl>
                            <Input placeholder="Jan Kowalski" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Adres Email</FormLabel>
                            <FormControl>
                              <Input placeholder="jan.kowalski@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Numer telefonu (opcjonalnie)</FormLabel>
                            <FormControl>
                              <Input placeholder="+48 123 456 789" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="service"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Forma terapii</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Wybierz formę terapii" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="adult">Terapia indywidualna dorosłych</SelectItem>
                              <SelectItem value="teen">Terapia młodzieży</SelectItem>
                              <SelectItem value="couples">Terapia par</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                      <FormField
                        control={form.control}
                        name="preferredDate"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel>Preferowana data</FormLabel>
                            <Popover>
                              <PopoverTrigger asChild>
                                <FormControl>
                                  <Button
                                    variant={"outline"}
                                    className={cn(
                                      "pl-3 text-left font-normal",
                                      !field.value && "text-muted-foreground"
                                    )}
                                  >
                                    {field.value ? (
                                      format(field.value, "PPP")
                                    ) : (
                                      <span>Wybierz datę</span>
                                    )}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                  </Button>
                                </FormControl>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                  mode="single"
                                  selected={field.value}
                                  onSelect={field.onChange}
                                  disabled={(date) =>
                                    date < new Date() || date < new Date("1900-01-01")
                                  }
                                  initialFocus
                                />
                              </PopoverContent>
                            </Popover>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="preferredTime"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Preferowana pora</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Wybierz porę dnia" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="morning">Poranek (9:00 - 12:00)</SelectItem>
                                <SelectItem value="afternoon">Popołudnie (12:00 - 16:00)</SelectItem>
                                <SelectItem value="evening">Wieczór (16:00 - 20:00)</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Twoja wiadomość</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Opisz krótko, w czym mogę Ci pomóc..."
                              className="min-h-[100px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="flex flex-col gap-2 pt-2">
                       <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
                        <Send className="mr-2 h-4 w-4" />
                        Wyślij wiadomość
                      </Button>
                      <Button asChild size="lg" variant="outline" className="w-full">
                        <a href="tel:+48502993944">
                          <Phone className="mr-2 h-4 w-4" />
                          Zadzwoń: +48 502 993 944
                        </a>
                      </Button>
                    </div>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>
          <div className="relative h-96 lg:h-full w-full rounded-lg overflow-hidden shadow-2xl border-4 border-white/10 group">
              <div className="absolute -inset-2 bg-card/80 backdrop-blur-sm rounded-lg transform rotate-3 group-hover:rotate-0 transition-transform duration-300"></div>
              <div className="absolute -inset-1 bg-card/80 backdrop-blur-sm rounded-lg transform -rotate-2 group-hover:rotate-0 transition-transform duration-300"></div>
              <div className="relative bg-background rounded-lg shadow-lg h-full w-full overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2433.996163351221!2d16.92214307711463!3d52.40828557201556!2m3!1f0!2f0!3f0!3m2!i1024!2i768!4f13.1!3m3!1m2!1s0x47045b33f31f1267%3A0x1a42354897f262b!2sPlac%20Wolno%C5%9Bci%206%2C%2061-738%20Pozna%C5%84!5e0!3m2!1sen!2spl!4v1722428807914!5m2!1sen!2spl"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mapa dojazdu - Plac Wolności 6, Poznań"
                  className="grayscale hover:grayscale-0 transition-all duration-300"
                ></iframe>
              </div>
          </div>
        </div>
      </div>
    </section>
  );
}
