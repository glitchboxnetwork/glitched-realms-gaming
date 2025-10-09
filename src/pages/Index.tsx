import Hero from "@/components/Hero";
import CoreValues from "@/components/CoreValues";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FeatureSection from "@/components/ui/stack-feature-section";
import WorkflowAutomation from "@/components/WorkflowAutomation";
import PricingSection from "@/components/ui/pricing-section";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Projects />
      <CoreValues />
      <FeatureSection />
      <WorkflowAutomation />
      <About />
      <PricingSection />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
