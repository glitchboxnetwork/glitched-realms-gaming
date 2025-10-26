import { ElectricCard } from "@/components/ui/electric-card";

const GamesGrid = () => {
  const games = [
    {
      badge: "Server Mode",
      title: "Survival",
      description: "Classic Minecraft survival with enhanced features and community gameplay.",
      color: "#00d4ff",
      variant: "swirl" as const,
      backgroundImage: "https://res.cloudinary.com/dsbups4jj/image/upload/v1745844650/Tile_survival_nh2lja.png",
      aspectRatio: "16 / 9",
    },
    {
      badge: "Server Mode",
      title: "RPG",
      description: "Role-playing adventures with custom quests and character progression.",
      color: "#ff00ff",
      variant: "hue" as const,
      backgroundImage: "https://res.cloudinary.com/dsbups4jj/image/upload/v1745844649/tile_rpg_dh3gdr.png",
      aspectRatio: "16 / 9",
    },
    {
      badge: "Server Mode",
      title: "Skyblock",
      description: "Build your island empire in the sky with unique challenges.",
      color: "#00ff88",
      variant: "swirl" as const,
      backgroundImage: "https://res.cloudinary.com/dsbups4jj/image/upload/v1745844651/tile_skyblock_umw16u.png",
      aspectRatio: "16 / 9",
    },
    {
      badge: "Server Mode",
      title: "Lifesteal",
      description: "Intense PvP action where every hit matters in this hardcore mode.",
      color: "#ff0044",
      variant: "hue" as const,
      backgroundImage: "https://res.cloudinary.com/dsbups4jj/image/upload/v1750251309/tile_bendings_copy_assks6.webp",
      aspectRatio: "16 / 9",
    },
  ];

  return (
    <section className="w-full py-20 px-4 bg-background">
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
            <div key={index} className="w-full">
              <ElectricCard
                variant={game.variant}
                color={game.color}
                badge={game.badge}
                title={game.title}
                description={game.description}
                backgroundImage={game.backgroundImage}
                width="100%"
                aspectRatio={game.aspectRatio}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GamesGrid;
