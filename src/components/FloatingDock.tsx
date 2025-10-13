import glitchboxLogo from "@/assets/glitchbox-logo.png";
import glitchedRealmsLogo from "@/assets/glitched-realms-logo.png";

const FloatingDock = () => {
  return (
    <div className="fixed right-6 top-[45%] -translate-y-1/2 z-50">
      <div className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-3 shadow-lg">
        <div className="flex flex-col items-center gap-3">
          {/* Glitchbox Logo */}
          <div className="relative group">
            <img
              src={glitchboxLogo}
              alt="Glitchbox"
              className="w-12 h-12 rounded-lg transition-all duration-300 hover:scale-110"
            />
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
          </div>
          
          {/* Glitched Realms Logo */}
          <button
            onClick={() => window.open("https://glitchedrealms.com/", "_blank")}
            className="relative group opacity-70 hover:opacity-100 transition-all duration-300"
          >
            <img
              src={glitchedRealmsLogo}
              alt="Glitched Realms"
              className="w-12 h-12 rounded-lg transition-all duration-300 hover:scale-110"
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FloatingDock;
