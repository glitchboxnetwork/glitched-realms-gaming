import { GlassDock, GlassFilter, DockIcon } from "@/components/ui/liquid-glass";
import glitchboxLogo from "@/assets/logo-1.png";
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
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50">
        <GlassDock icons={dockIcons} />
      </div>
    </>
  );
};

export default FloatingDock;
