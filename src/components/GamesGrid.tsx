import { ElectricCard } from "@/components/ui/electric-card";
import { Box, Hexagon, ScrollText, Rocket, Unlock, Shield, Gamepad2 } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState } from "react";
import GameModal from "@/components/GameModal";

const GamesGrid = () => {
  const isMobile = useIsMobile();
  const [selectedGame, setSelectedGame] = useState<{ title: string; ip: string; comingSoon?: boolean } | null>(null);
  
  const javaOnly = (
    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
      <Box size={12} />
      <span>JAVA</span>
    </span>
  );

  const javaBedrock = (
    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
      <Box size={12} />
      <span>JAVA</span>
      <span style={{ margin: '0 0.15rem' }}>+</span>
      <Hexagon size={12} />
      <span>BEDROCK</span>
    </span>
  );

  const games = [
    {
      badge: javaOnly,
      title: "Multi-mode SMP",
      description: "Free-to-play multiplayer survival with minigames and PvP combat. No premium perks or paid advantages - everyone plays on equal ground.",
      color: "#9d4edd",
      variant: "hue" as const,
      backgroundImage: isMobile 
        ? "https://res.cloudinary.com/dsbups4jj/image/upload/v1750251324/tile_multi_modes_2_copy_w7u8h6.webp"
        : "https://res.cloudinary.com/djxzpihss/image/upload/v1750427958/dddd_dczj3x_kcvcsm.webp",
      fullWidth: true,
      serverIp: "smp.glitchbox.net",
      serverInfo: [
        { icon: <ScrollText size={12} />, label: "PaperMC", tooltip: "High-performance Minecraft server software with optimizations and plugin support" },
        { icon: <Rocket size={12} />, label: "TLauncher", tooltip: "Compatible with TLauncher - a free Minecraft launcher for non-premium accounts" },
        { icon: <Unlock size={12} />, label: "Non-Premium", tooltip: "No paid Minecraft account required - play for free without a premium license" },
      ],
    },
    {
      badge: javaBedrock,
      title: "Survival",
      description: "Classic Minecraft survival with enhanced features and community gameplay.",
      color: "#00d4ff",
      variant: "swirl" as const,
      backgroundImage: "https://res.cloudinary.com/dsbups4jj/image/upload/v1745844650/Tile_survival_nh2lja.png",
      serverIp: "survival.glitchbox.net",
      serverInfo: [
        { icon: <ScrollText size={12} />, label: "PaperMC", tooltip: "High-performance Minecraft server software with optimizations and plugin support" },
        { icon: <Gamepad2 size={12} />, label: "Official Launcher", tooltip: "Requires the official Minecraft launcher from Mojang" },
        { icon: <Shield size={12} />, label: "Premium", tooltip: "Paid Minecraft account required to play on this server" },
      ],
    },
    {
      badge: javaOnly,
      title: "Bendings",
      description: "Master elemental powers with progressive abilities and compete on leaderboards.",
      color: "#ff0044",
      variant: "hue" as const,
      backgroundImage: "https://res.cloudinary.com/dsbups4jj/image/upload/v1750251309/tile_bendings_copy_assks6.webp",
      serverIp: "bendings.glitchbox.net",
      serverInfo: [
        { icon: <ScrollText size={12} />, label: "PaperMC", tooltip: "High-performance Minecraft server software with optimizations and plugin support" },
        { icon: <Rocket size={12} />, label: "TLauncher", tooltip: "Compatible with TLauncher - a free Minecraft launcher for non-premium accounts" },
        { icon: <Unlock size={12} />, label: "Non-Premium", tooltip: "No paid Minecraft account required - play for free without a premium license" },
      ],
    },
    {
      badge: javaBedrock,
      title: "Skyblock",
      description: "Build your island empire in the sky with unique challenges.",
      color: "#00ff88",
      variant: "swirl" as const,
      backgroundImage: "https://res.cloudinary.com/dsbups4jj/image/upload/v1745844651/tile_skyblock_umw16u.png",
      serverIp: "skyblock.glitchbox.net",
      comingSoon: true,
      serverInfo: [
        { icon: <ScrollText size={12} />, label: "PaperMC", tooltip: "High-performance Minecraft server software with optimizations and plugin support" },
        { icon: <Gamepad2 size={12} />, label: "Official Launcher", tooltip: "Requires the official Minecraft launcher from Mojang" },
        { icon: <Shield size={12} />, label: "Premium", tooltip: "Paid Minecraft account required to play on this server" },
      ],
    },
    {
      badge: javaBedrock,
      title: "RPG",
      description: "Role-playing adventures with custom quests and character progression.",
      color: "#ff00ff",
      variant: "hue" as const,
      backgroundImage: "https://res.cloudinary.com/dsbups4jj/image/upload/v1745844649/tile_rpg_dh3gdr.png",
      serverIp: "rpg.glitchbox.net",
      comingSoon: true,
      serverInfo: [
        { icon: <ScrollText size={12} />, label: "PaperMC", tooltip: "High-performance Minecraft server software with optimizations and plugin support" },
        { icon: <Gamepad2 size={12} />, label: "Official Launcher", tooltip: "Requires the official Minecraft launcher from Mojang" },
        { icon: <Shield size={12} />, label: "Premium", tooltip: "Paid Minecraft account required to play on this server" },
      ],
    },
  ];

  return (
    <section id="games" className="w-full py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Game Modes
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Experience diverse gaming worlds with unique challenges and adventures
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {games.map((game, index) => (
            <div 
              key={index} 
              className={`w-full cursor-pointer ${game.fullWidth ? 'md:col-span-2' : ''}`}
              onClick={() => setSelectedGame({ title: game.title, ip: game.serverIp, comingSoon: game.comingSoon })}
            >
              <ElectricCard
                variant={game.variant}
                color={game.color}
                badge={game.badge}
                title={game.title}
                description={game.description}
                backgroundImage={game.backgroundImage}
                serverInfo={game.serverInfo}
                width="100%"
              />
            </div>
          ))}
        </div>
      </div>

      <GameModal
        isOpen={selectedGame !== null}
        onClose={() => setSelectedGame(null)}
        gameTitle={selectedGame?.title || ""}
        serverIp={selectedGame?.ip || ""}
        comingSoon={selectedGame?.comingSoon}
      />
    </section>
  );
};

export default GamesGrid;
