import ExpandableGallery from "@/components/ui/gallery-animation";

const Projects = () => {
  const gameVisuals = [
    "https://res.cloudinary.com/dsbups4jj/image/upload/v1745844650/Tile_survival_nh2lja.png",
    "https://res.cloudinary.com/dsbups4jj/image/upload/v1745844649/tile_rpg_dh3gdr.png",
    "https://res.cloudinary.com/dsbups4jj/image/upload/v1745844651/tile_skyblock_umw16u.png",
    "https://res.cloudinary.com/dsbups4jj/image/upload/v1750251309/tile_bendings_copy_assks6.webp",
  ];

  return (
    <section id="projects" className="w-full py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            In-Game Visuals
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Immerse yourself in stunning environments and unique gameplay experiences across our diverse game modes
          </p>
        </div>
        
        <ExpandableGallery images={gameVisuals} className="w-full max-w-6xl mx-auto" />
      </div>
    </section>
  );
};

export default Projects;