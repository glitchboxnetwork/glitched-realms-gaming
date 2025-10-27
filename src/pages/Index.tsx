import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import GamesGrid from "@/components/GamesGrid";
import FloatingDock from "@/components/FloatingDock";
import GlitchBoxNav from "@/components/GlitchBoxNav";
import SocialLinks from "@/components/ui/social-links";
import BackToTop from "@/components/BackToTop";

const Index = () => {
  return (
    <div className="min-h-screen">
      <GlitchBoxNav />
      <FloatingDock />
      <SocialLinks
        links={[
          { platform: "discord", href: "https://discord.gg/nmmr3CHRZJ" },
          { platform: "status", href: "https://status.glitchbox.net" },
        ]}
        showOnMobile={true}
        floatingButtonColor="bg-[#5865F2]"
      />
      <Hero />
      <GamesGrid />
      <Projects />
      <About />
      <Contact />
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Index;
