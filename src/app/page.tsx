
'use client';

import { useState } from 'react';
import { HeroSection } from '@/components/sections/hero';
import { AboutSection } from '@/components/sections/about';
import { ServicesSection } from '@/components/sections/services';
import { ContactSection } from '@/components/sections/contact';
import { Footer } from '@/components/layout/footer';

export default function Home() {
  const [isContactOpen, setContactOpen] = useState(false);

  return (
    <>
      <main className="flex-grow">
        <HeroSection onContactOpen={() => setContactOpen(true)} />
        <AboutSection />
        <ServicesSection />
        <ContactSection isOpen={isContactOpen} onOpenChange={setContactOpen} />
      </main>
      <Footer />
    </>
  );
}
