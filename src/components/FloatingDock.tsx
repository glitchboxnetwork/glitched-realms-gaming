import { useState } from "react";
import glitchezLogo from "@/assets/gezdockgricon.webp";
import glitchboxLogo from "@/assets/dockgricon.webp";
import glitchedRealmsLogo from "@/assets/maindockgricon.webp";
import { Plus, X } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const FloatingDock = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <TooltipProvider>
      <div className="fixed right-0 top-[45%] -translate-y-1/2 z-50 flex items-start">
        {/* Dock Content - Always visible on desktop, toggleable on mobile */}
        <div className={`
          bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-3 shadow-lg
          lg:block lg:mr-6
          ${isOpen ? 'block' : 'hidden'}
        `}>
          <div className="flex flex-col items-center gap-3">
            {/* Glitchez Logo */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={() => window.open("https://glitchez.com/", "_blank")}
                  className="relative group opacity-70 hover:opacity-100 transition-all duration-300"
                >
                  <img
                    src={glitchezLogo}
                    alt="Glitchez"
                    className="w-10 h-10 rounded-lg transition-all duration-300 hover:scale-110"
                  />
                </button>
              </TooltipTrigger>
              <TooltipContent 
                side="left" 
                className="!bg-white !text-black shadow-lg font-semibold px-4 py-2"
              >
                <span className="text-sm">Glitchez</span>
              </TooltipContent>
            </Tooltip>
            
            {/* Glitchbox Logo */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={() => window.open("https://glitchbox.net/", "_blank")}
                  className="relative group opacity-70 hover:opacity-100 transition-all duration-300"
                >
                  <img
                    src={glitchboxLogo}
                    alt="Glitchbox"
                    className="w-10 h-10 rounded-lg transition-all duration-300 hover:scale-110"
                  />
                </button>
              </TooltipTrigger>
              <TooltipContent 
                side="left" 
                className="!bg-white !text-black shadow-lg font-semibold px-4 py-2"
              >
                <span className="text-sm">Creativity Reimagined</span>
              </TooltipContent>
            </Tooltip>
            
            {/* Glitched Realms Logo */}
            <div className="relative group transition-all duration-300">
              <img
                src={glitchedRealmsLogo}
                alt="Glitched Realms"
                className="w-10 h-10 rounded-lg transition-all duration-300 hover:scale-110"
              />
              <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
            </div>
          </div>
        </div>

        {/* Toggle Button - Only visible on mobile, positioned flush with dock */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden bg-card/80 backdrop-blur-sm border border-border rounded-tl-lg rounded-bl-lg w-10 h-10 flex items-center justify-center shadow-lg hover:scale-105 transition-all duration-300"
          aria-label={isOpen ? "Close dock" : "Open dock"}
        >
          {isOpen ? (
            <X className="w-4 h-4 text-foreground" />
          ) : (
            <Plus className="w-4 h-4 text-foreground" />
          )}
        </button>
      </div>
    </TooltipProvider>
  );
};

export default FloatingDock;
