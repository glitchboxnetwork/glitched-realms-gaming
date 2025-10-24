import InteractiveImageBentoGallery from "@/components/ui/bento-gallery";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const Projects = () => {
  const imageItems = [
    {
      id: 1,
      title: "Brand Identity Design",
      desc: "Complete visual identity package",
      url: "https://res.cloudinary.com/djxzpihss/image/upload/v1761128371/1_w2tr23.jpg",
      span: "md:col-span-2 md:row-span-2",
    },
    {
      id: 2,
      title: "Product Launch",
      desc: "Product Promos",
      url: "https://res.cloudinary.com/djxzpihss/image/upload/v1761128371/2_fyeoqz.jpg",
      span: "md:row-span-1",
    },
    {
      id: 3,
      title: "Social Media Post",
      desc: "High Engagement",
      url: "https://res.cloudinary.com/djxzpihss/image/upload/v1761128376/3_stxfmj.jpg",
      span: "md:row-span-1",
    },
    {
      id: 4,
      title: "Short-Form Video",
      desc: "Tiktoks, IG Reels & YT Shorts",
      url: "https://res.cloudinary.com/djxzpihss/video/upload/v1761215072/Card_Shorts_ufbava.webm",
      coverUrl: "https://res.cloudinary.com/djxzpihss/image/upload/v1761128818/combined11_cover_vmw2zr.jpg",
      isVideo: true,
      span: "md:row-span-2",
    },
    {
      id: 5,
      title: "Presentation Opener",
      desc: "Corporate Pitch Decks & Presentations",
      url: "https://res.cloudinary.com/djxzpihss/image/upload/v1761212239/kkrbig_loxbs3.webp",
      span: "md:col-span-2 md:row-span-1",
    },
    {
      id: 6,
      title: "YouTube Thumbnail",
      desc: "High CTR",
      url: "https://res.cloudinary.com/djxzpihss/image/upload/v1761302521/t_m6wwag.webp",
      span: "md:col-span-2 md:row-span-1",
    },
  ];

  return (
    <section id="projects">
      <InteractiveImageBentoGallery
        imageItems={imageItems}
        title="Portfolio"
        description="Explore our creative showcase through an interactive gallery experience"
      />
    </section>
  );
};

export default Projects;