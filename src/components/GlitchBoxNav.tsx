import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import navbarLogo from "@/assets/navbar-logo.png";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { useState, useEffect } from "react";

const GlitchBoxNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsOpen(false);
  };

  const menuItems = [
    { label: "Services", id: "core-values" },
    { label: "Projects", id: "projects" },
    { label: "About", id: "about" },
    { label: "FAQ", id: "faq" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? "backdrop-blur-lg border-b bg-background/95 supports-[backdrop-filter]:bg-background/80" 
        : "bg-transparent border-b border-transparent"
    }`}>
      <div className="container-custom">
        <div className="flex items-center h-16 relative">
          <button onClick={scrollToTop} className="flex items-center cursor-pointer">
            <img 
              src="https://res.cloudinary.com/djxzpihss/image/upload/v1761511342/navbar-logo_qmf2mr.webp" 
              alt="GlitchBox" 
              className={`transition-all duration-300 ${isScrolled ? "h-6" : "h-10"}`}
            />
          </button>

          {/* Desktop Navigation - Centered */}
          <NavigationMenu className="hidden lg:flex absolute left-1/2 -translate-x-1/2">
            <NavigationMenuList>
              {menuItems.map((item) => (
                <NavigationMenuItem key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className={cn(navigationMenuTriggerStyle(), "cursor-pointer")}
                  >
                    {item.label}
                  </button>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="flex items-center gap-2 ml-auto">
            <Button 
              onClick={() => scrollToSection("footer")} 
              size="sm" 
              className="btn-hero hidden lg:flex"
            >
              Contact
            </Button>

            {/* Mobile Hamburger Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64">
                <div className="flex flex-col gap-3 mt-16">
                  {menuItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className="text-left px-4 py-2 text-base font-medium hover:bg-accent rounded-md transition-colors"
                    >
                      {item.label}
                    </button>
                  ))}
                  <Button 
                    onClick={() => scrollToSection("footer")} 
                    size="sm" 
                    className="btn-hero mt-6 self-center px-8"
                  >
                    Contact
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default GlitchBoxNav;
