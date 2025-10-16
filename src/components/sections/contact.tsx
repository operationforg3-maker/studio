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
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Mail, Send } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters.',
  }),
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  message: z.string().min(10, {
    message: 'Message must be at least 10 characters.',
  }),
});

export function ContactSection() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // In a real app, you would handle form submission here (e.g., API call)
    console.log(values);
    toast({
      title: 'Message Sent!',
      description: "Thank you for reaching out. I'll be in touch soon.",
    });
    form.reset();
  }

  return (
    <section id="contact" className="relative w-full py-16 sm:py-24 bg-background overflow-hidden">
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-accent/50 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl transition-transform duration-500 hover:scale-110"></div>
       <div className="absolute bottom-0 right-0 w-40 h-40 border-8 border-dashed border-primary/20 rounded-full translate-x-1/4 translate-y-1/4 animate-spin-slow"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline">
            Kontakt
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Have a question or want to schedule a consultation? Fill out the form below or email me directly.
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
        </div>

        <div className="mt-12 max-w-xl mx-auto">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input placeholder="john.doe@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Message</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Tell me a little about what you're looking for..."
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
