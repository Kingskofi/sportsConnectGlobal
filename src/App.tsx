import { useState } from 'react';
import { siteContent } from './content/siteContent';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VisionMission } from './components/VisionMission';
import { ServicesSection } from './components/ServicesSection';
import { WhoWeServe } from './components/WhoWeServe';
import { AboutSection } from './components/AboutSection';
import { StructureSection } from './components/StructureSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';

export default function App() {
  const [selectedEnquiryType, setSelectedEnquiryType] = useState<string>('');
  const [activeLegalModal, setActiveLegalModal] = useState<'privacy' | 'terms' | null>(
    null,
  );

  const handleSelectService = (serviceTitle: string) => {
    setSelectedEnquiryType(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A1628]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#C8F930] focus:text-[#0A1628] focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <VisionMission />
        <ServicesSection onSelectService={handleSelectService} />
        <WhoWeServe />
        <AboutSection />
        <StructureSection />
        <ContactSection preselectedEnquiryType={selectedEnquiryType} />
      </main>

      <Footer onOpenLegal={(type) => setActiveLegalModal(type)} />

      {activeLegalModal && (
        <LegalModal
          title={siteContent.footer.legalContent[activeLegalModal].title}
          paragraphs={siteContent.footer.legalContent[activeLegalModal].body}
          onClose={() => setActiveLegalModal(null)}
        />
      )}
    </div>
  );
}
