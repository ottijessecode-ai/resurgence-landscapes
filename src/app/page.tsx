import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/ui/Footer';
import { ScrollyTellingHero } from '@/components/ScrollyTellingHero';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { FeaturedProjectsSection } from '@/components/sections/FeaturedProjectsSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-mist-bg text-mist-light">
      <Navbar />

      {/* Cinematic scrollytelling hero */}
      <ScrollyTellingHero />

      {/* Colour-blocked sections */}
      <ServicesSection />
      <ProcessSection />
      <FeaturedProjectsSection />
      <AboutSection />
      <ContactSection />

      <Footer />
    </main>
  );
}
