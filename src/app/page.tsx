import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { HeroSection } from '@/components/sections/hero';
import { AboutSection } from '@/components/sections/about';
import { ServicesSection } from '@/components/sections/services';
import { ContactSection } from '@/components/sections/contact';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { MobileNav } from '@/components/layout/mobile-nav';
import { SidebarDimmer } from '@/components/ui/sidebar-dimmer';

export default function Home() {
  return (
    <SidebarProvider>
      <div className="flex flex-col min-h-dvh bg-background text-foreground">
        <Sidebar side="right" collapsible="offcanvas">
          <MobileNav />
        </Sidebar>
        <SidebarInset>
          <SidebarDimmer />
          <Header />
          <main className="flex-grow">
            <HeroSection />
            <AboutSection />
            <ServicesSection />
            <ContactSection />
          </main>
          <Footer />
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
