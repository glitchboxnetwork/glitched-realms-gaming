import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FeatureSection from "@/components/ui/stack-feature-section";
import WorkflowAutomation from "@/components/WorkflowAutomation";
import Reviews from "@/components/Reviews";
import PricingSection from "@/components/ui/pricing-section";
import FAQ1 from "@/components/ui/faq-monochrome";
import FloatingDock from "@/components/FloatingDock";

const Index = () => {
  return (
    <div className="min-h-screen">
      <FloatingDock />
      <Hero />
      <Projects />
      <FeatureSection />
      <WorkflowAutomation />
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
