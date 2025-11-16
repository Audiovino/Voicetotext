import { useState } from "react";
import { Navigation } from "@/components/sections/Navigation";
import { HeroSection } from "@/components/sections/HeroSection";
import { DemoModal } from "@/components/sections/DemoModal";
import { ExploreInteractiveSection } from "@/components/sections/ExploreInteractiveSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { AboutUsSection } from "@/components/sections/AboutUsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ServicesBanner } from "@/components/sections/ServicesBanner";
import { Footer } from "@/components/sections/Footer";
import { ProjectGallery } from "@/components/ProjectGallery";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ScrollToTop } from "@/components/ScrollToTop";
import { CookieConsent } from "@/components/CookieConsent";
import { LoadingScreen } from "@/components/LoadingScreen";
import { ReadingProgress } from "@/components/ReadingProgress";

const Index = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showDemo, setShowDemo] = useState(false);

  const handleDemoClick = () => {
    setShowDemo(true);
    setTimeout(() => {
      window.open('https://www.web3d.app/portfolio-es', '_blank');
    }, 2000);
  };

  return (
    <>
      <LoadingScreen />
      <ReadingProgress />
      <div className="min-h-screen gradient-hero">
        <Navigation />
        <HeroSection onDemoClick={handleDemoClick} />
        <DemoModal showDemo={showDemo} onClose={() => setShowDemo(false)} />
        <ServicesBanner />
        <ExploreInteractiveSection />
        <HowItWorksSection />
        <FeaturedProjectsSection />
        <BenefitsSection />
        <TestimonialsSection />
        <AboutUsSection />
        <FAQSection />
        <ContactSection />
        <Footer />

        {/* Floating Buttons */}
        <WhatsAppButton />
        <ScrollToTop />
        <CookieConsent />

        {/* Project Modal */}
        {selectedProject && (
          <ProjectGallery 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </div>
    </>
  );
};

export default Index;
