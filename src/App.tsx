import {useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {CertificationSection} from './components/CertificationSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {PortfolioSection} from './components/PortfolioSection';
import {ProcessSection} from './components/ProcessSection';
import {ServicesSection} from './components/ServicesSection';
import {SkillsSection} from './components/SkillsSection';
import {TestimonialsSection} from './components/TestimonialsSection';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('Social Media Marketing');

  return (
    <div className="min-h-screen flex flex-col bg-[#F2EBDD] text-[#292D29]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#F2EBDD] focus:text-[#173D32] focus:border focus:border-[#173D32] focus:text-sm focus:font-medium"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={setSelectedService} />
        <SkillsSection />
        <PortfolioSection onSelectService={setSelectedService} />
        <ProcessSection />
        <CertificationSection />
        <TestimonialsSection />
        <ContactSection selectedService={selectedService} />
      </main>

      <Footer />
    </div>
  );
}
