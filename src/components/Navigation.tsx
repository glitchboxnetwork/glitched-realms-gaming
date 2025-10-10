import { useState, useEffect } from "react";
import { Menu, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ToggleTheme } from "@/components/ui/toggle-theme";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-lg border-b transition-all duration-300 ${
      isScrolled 
        ? "bg-background/95 border-border shadow-lg" 
        : "bg-background/80 border-border/50"
    }`}>
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Zap className="h-8 w-8 text-accent animate-pulse-glow" />
              <div className="absolute inset-0 h-8 w-8 text-secondary opacity-50 animate-ping" />
            </div>
            <span className="text-2xl font-bold text-primary">
              GlitchBox
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("services")}
              className="text-foreground/80 hover:text-accent transition-colors duration-300"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="text-foreground/80 hover:text-accent transition-colors duration-300"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-foreground/80 hover:text-accent transition-colors duration-300"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-foreground/80 hover:text-accent transition-colors duration-300"
            >
              Contact
            </button>
          </div>

          {/* Theme Toggle & CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <ToggleTheme />
            <Button
              onClick={() => scrollToSection("contact")}
              className="btn-hero"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-foreground hover:bg-muted transition-colors"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border/50 animate-fade-in">
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection("services")}
                className="text-left py-2 text-foreground/80 hover:text-accent transition-colors duration-300"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className="text-left py-2 text-foreground/80 hover:text-accent transition-colors duration-300"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-left py-2 text-foreground/80 hover:text-accent transition-colors duration-300"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-left py-2 text-foreground/80 hover:text-accent transition-colors duration-300"
              >
                Contact
              </button>
              <div className="flex items-center justify-between mt-4">
                <ToggleTheme />
                <Button
                  onClick={() => scrollToSection("contact")}
                  className="btn-hero flex-1 ml-4"
                >
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;