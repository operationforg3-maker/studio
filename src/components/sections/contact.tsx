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
  DialogDescription,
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
import { Mail, Send, CalendarIcon } from 'lucide-react';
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
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline">
            Kontakt
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Masz pytanie lub chcesz umówić się na konsultację? Wypełnij formularz lub napisz do mnie bezpośrednio.
          </p>
          <div className="mt-6 flex items-center justify-center gap-2 text-muted-foreground">
            <Mail className="h-5 w-5" />
            <a
              href="mailto:hello@aleksandrag.com"
              className="font-medium text-foreground hover:text-primary transition-colors"
            >
              hello@aleksandrag.com
            </a>
          </div>

          <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogTrigger asChild>
              <Button size="lg" className="mt-10">
                <Send className="mr-2 h-4 w-4" />
                Umów Konsultację
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Umów Konsultację</DialogTitle>
                <DialogDescription>
                  Wypełnij poniższy formularz, aby umówić się na konsultację. Skontaktuję się z Tobą, aby potwierdzić termin.
                </DialogDescription>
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
                        <FormLabel>Rodzaj terapii</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Wybierz rodzaj usługi" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="individual">Terapia indywidualna</SelectItem>
                            <SelectItem value="couples">Terapia par</SelectItem>
                            <SelectItem value="cbt">Terapia poznawczo-behawioralna (CBT)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
                    <Send className="mr-2 h-4 w-4" />
                    Wyślij wiadomość
                  </Button>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
}
