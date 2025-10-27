import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, Gamepad2, Camera, User } from "lucide-react";
import { useState, useEffect } from "react";
import { AnimeNavBar } from "@/components/ui/anime-navbar";
import { Button04 } from "@/components/ui/button-04";
import { useToast } from "@/hooks/use-toast";
import VoteModal from "@/components/VoteModal";

const GlitchBoxNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVoteModalOpen, setIsVoteModalOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (id === "account") {
      toast({
        title: "Redirecting...",
        description: "You are being redirected to the Account Portal...",
      });
      setTimeout(() => {
        window.location.href = "https://shop.glitchbox.net";
      }, 1500);
      setIsOpen(false);
      return;
    }

    if (id === "footer") {
      setIsVoteModalOpen(true);
      setIsOpen(false);
      return;
    }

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
    { label: "Games", id: "games", name: "Games", icon: Gamepad2 },
    { label: "Screenshots", id: "projects", name: "Screenshots", icon: Camera },
    { label: "Account", id: "account", name: "Account", icon: User },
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
          <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2">
            <AnimeNavBar 
              items={menuItems}
              defaultActive="Games"
              onItemClick={scrollToSection}
            />
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <div className="hidden lg:block">
              <Button04 
                text="Vote for Server"
                href="#footer"
                onClick={() => scrollToSection("footer")}
              />
            </div>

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
                  <div className="mt-6 self-center">
                    <Button04 
                      text="Vote for Server"
                      href="#footer"
                      onClick={() => scrollToSection("footer")}
                    />
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
      <VoteModal isOpen={isVoteModalOpen} onClose={() => setIsVoteModalOpen(false)} />
    </nav>
  );
};

export default GlitchBoxNav;
