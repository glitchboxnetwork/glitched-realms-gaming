import glitchboxLogo from "@/assets/dockgricon.webp";
import glitchedRealmsLogo from "@/assets/maindockgricon.webp";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const FloatingDock = () => {
  return (
    <TooltipProvider>
      <div className="fixed right-6 top-[45%] -translate-y-1/2 z-50">
        <div className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-3 shadow-lg">
          <div className="flex flex-col items-center gap-3">
            {/* Glitchbox Logo */}
            <div className="relative group">
              <img
                src={glitchboxLogo}
                alt="Glitchbox"
                className="w-10 h-10 rounded-lg transition-all duration-300 hover:scale-110"
              />
              <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
            </div>
            
            {/* Glitched Realms Logo */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={() => window.open("https://glitchedrealms.com/", "_blank")}
                  className="relative group opacity-70 hover:opacity-100 transition-all duration-300"
                >
                  <img
                    src={glitchedRealmsLogo}
                    alt="Glitched Realms"
                    className="w-10 h-10 rounded-lg transition-all duration-300 hover:scale-110"
                  />
                </button>
              </TooltipTrigger>
              <TooltipContent 
                side="left" 
                className="!bg-gradient-to-r !from-primary !to-purple-600 !text-white !border-0 shadow-lg font-semibold px-4 py-2"
              >
                <span className="text-sm">Ultimate Minecraft</span>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
};

export default FloatingDock;
