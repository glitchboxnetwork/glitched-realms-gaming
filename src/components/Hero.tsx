import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import GlitchText from "@/components/ui/glitch-text";
import heroImage from "@/assets/hero-bg.jpg";
import mascotFront from "@/assets/mascot-front.png";
import mascotBack from "@/assets/mascot-back.png";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-pattern">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-background/95" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "-3s" }} />
      
      {/* Mascot Elements */}
      <div className="absolute top-20 right-10 hidden lg:block animate-float" style={{ animationDelay: "-1s" }}>
        <img src={mascotFront} alt="GlitchBox Mascot" className="w-24 h-24 drop-shadow-lg" />
      </div>
      <div className="absolute bottom-20 left-10 hidden lg:block animate-float" style={{ animationDelay: "-4s" }}>
        <img src={mascotBack} alt="GlitchBox Mascot Back" className="w-20 h-20 drop-shadow-lg opacity-80" />
      </div>

      <div className="container-custom relative z-10 text-center section-padding">
        <div className="max-w-4xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-primary">
              Creative Solutions
            </span>
            <br />
            <GlitchText
              speed={0.8}
              enableShadows={true}
              enableOnHover={false}
              className="text-5xl md:text-7xl"
            >
              That Actually Work
            </GlitchText>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto">
            We're <strong className="text-accent font-semibold">GlitchBox</strong> - where cutting-edge technology meets 
            creative excellence. We build premium digital experiences that drive real business results.
          </p>

          {/* Trust Indicators */}
          <div className="flex items-center justify-center space-x-8 mb-12 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span>Fortune 500 Trusted</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
              <span>Award Winning</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span>Global Reach</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={() => scrollToSection("projects")}
              className="btn-hero group"
            >
              View Our Work
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              onClick={() => scrollToSection("contact")}
              variant="outline"
              className="btn-outline-hero group"
            >
              <Play className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
              Let's Talk
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-border/50">
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Projects Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary mb-2">15+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">98%</div>
              <div className="text-sm text-muted-foreground">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Global Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;