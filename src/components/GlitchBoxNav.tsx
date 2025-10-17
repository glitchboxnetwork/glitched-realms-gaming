import { useState, useEffect } from "react";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import navbarLogo from "@/assets/navbar-logo.png";
import { Button } from "@/components/ui/button";
import BasicModal from "@/components/ui/modal";

const GlitchBoxNav = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Load Typeform script when modal opens
  useEffect(() => {
    if (isModalOpen && !document.querySelector('script[src="//embed.typeform.com/next/embed.js"]')) {
      const script = document.createElement('script');
      script.src = '//embed.typeform.com/next/embed.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, [isModalOpen]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg border-b bg-background/95 supports-[backdrop-filter]:bg-background/80">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          <button onClick={scrollToTop} className="flex items-center cursor-pointer">
            <img src={navbarLogo} alt="GlitchBox" className="h-6" />
          </button>

          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <button
                  onClick={() => scrollToSection("core-values")}
                  className={cn(navigationMenuTriggerStyle(), "cursor-pointer")}
                >
                  Services
                </button>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <button
                  onClick={() => scrollToSection("projects")}
                  className={cn(navigationMenuTriggerStyle(), "cursor-pointer")}
                >
                  Projects
                </button>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <button
                  onClick={() => scrollToSection("about")}
                  className={cn(navigationMenuTriggerStyle(), "cursor-pointer")}
                >
                  About
                </button>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <button
                  onClick={() => scrollToSection("faq")}
                  className={cn(navigationMenuTriggerStyle(), "cursor-pointer")}
                >
                  FAQ
                </button>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <Button onClick={() => setIsModalOpen(true)} size="sm" className="btn-hero">
            Contact
          </Button>
        </div>
      </div>

      {/* Typeform Modal */}
      <BasicModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Contact Us"
        size="lg"
      >
        <div data-tf-live="01K7PH2F49KXBXS447K7B8WDCV"></div>
      </BasicModal>
    </nav>
  );
};

export default GlitchBoxNav;
