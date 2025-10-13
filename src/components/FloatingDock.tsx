import { GlassDock, GlassFilter, DockIcon } from "@/components/ui/liquid-glass";
import glitchboxLogo from "@/assets/glitchbox-logo.png";
import glitchedRealmsLogo from "@/assets/glitched-realms-logo.png";

const FloatingDock = () => {
  const dockIcons: DockIcon[] = [
    {
      src: glitchboxLogo,
      alt: "Glitchbox",
      isActive: true,
    },
    {
      src: glitchedRealmsLogo,
      alt: "Glitched Realms",
      isActive: false,
      onClick: () => {
        window.open("https://glitchedrealms.com/", "_blank");
      },
    },
  ];

  return (
    <>
      <GlassFilter />
      <div className="fixed right-6 top-[45%] -translate-y-1/2 z-50">
        <GlassDock icons={dockIcons} />
      </div>
    </>
  );
};

export default FloatingDock;
