import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import navbarLogo from "@/assets/navbar-logo.png";
import { Button } from "@/components/ui/button";

const GlitchBoxNav = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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
                  onClick={() => scrollToSection("projects")}
                  className={cn(navigationMenuTriggerStyle())}
                >
                  Projects
                </button>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <button
                  onClick={() => scrollToSection("services")}
                  className={cn(navigationMenuTriggerStyle())}
                >
                  Services
                </button>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <button
                  onClick={() => scrollToSection("about")}
                  className={cn(navigationMenuTriggerStyle())}
                >
                  About
                </button>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <button
                  onClick={() => scrollToSection("pricing")}
                  className={cn(navigationMenuTriggerStyle())}
                >
                  Pricing
                </button>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <button
                  onClick={() => scrollToSection("faq")}
                  className={cn(navigationMenuTriggerStyle())}
                >
                  FAQ
                </button>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <Button onClick={() => scrollToSection("contact")} className="btn-hero">
            Get Started
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default GlitchBoxNav;
