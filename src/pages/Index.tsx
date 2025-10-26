import Hero from "@/components/Hero";
import CoreValues from "@/components/CoreValues";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import GamesGrid from "@/components/GamesGrid";
import WorkflowAutomation from "@/components/WorkflowAutomation";
import Reviews from "@/components/Reviews";
import PricingSection from "@/components/ui/pricing-section";
import FAQ1 from "@/components/ui/faq-monochrome";
import FloatingDock from "@/components/FloatingDock";
import GlitchBoxNav from "@/components/GlitchBoxNav";

const Index = () => {
  return (
    <div className="min-h-screen">
      <GlitchBoxNav />
      <FloatingDock />
      <Hero />
      <CoreValues />
      <GamesGrid />
      <WorkflowAutomation />
      <Projects />
      <About />
      <Reviews />
      <PricingSection />
      <FAQ1 />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
