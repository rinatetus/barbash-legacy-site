import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import ProceduresSection from "@/components/ProceduresSection";
import ResearchSection from "@/components/ResearchSection";
import ResilienceSection from "@/components/ResilienceSection";
import PressSection from "@/components/PressSection";
import InstitutionsSection from "@/components/InstitutionsSection";
import PhilosophySection from "@/components/PhilosophySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) setTimeout(() => el.scrollIntoView(), 50);
  }, [hash]);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ProceduresSection />
      <ExpertiseSection />
      <AboutSection />
      <ResearchSection />
      <ResilienceSection />
      <InstitutionsSection />
      <PressSection />
      <PhilosophySection />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Index;
