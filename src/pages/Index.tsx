import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import GamesGrid from "@/components/GamesGrid";
import FloatingDock from "@/components/FloatingDock";
import GlitchBoxNav from "@/components/GlitchBoxNav";

const Index = () => {
  return (
    <div className="min-h-screen">
      <GlitchBoxNav />
      <FloatingDock />
      <Hero />
      <GamesGrid />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
