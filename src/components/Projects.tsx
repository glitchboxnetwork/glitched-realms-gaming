import InteractiveImageBentoGallery from "@/components/ui/bento-gallery";
import portfolio1 from "@/assets/portfolio-1.png";
import portfolio2 from "@/assets/portfolio-2.png";
import portfolio3 from "@/assets/portfolio-3.png";

const Projects = () => {
  const imageItems = [
    {
      id: 1,
      title: "Brand Identity Design",
      desc: "Complete visual identity package",
      url: portfolio1,
      span: "md:col-span-2 md:row-span-2",
    },
    {
      id: 2,
      title: "Product Launch Video",
      desc: "Cinematic promotional content",
      url: portfolio2,
      span: "md:row-span-2",
    },
    {
      id: 3,
      title: "E-commerce Website",
      desc: "Responsive online store",
      url: portfolio3,
      span: "md:col-span-2 md:row-span-1",
    },
    {
      id: 4,
      title: "Animation Storyboard",
      desc: "Frame-by-frame planning",
      url: portfolio1,
      span: "md:row-span-1",
    },
    {
      id: 5,
      title: "Marketing Campaign",
      desc: "Multi-channel design assets",
      url: portfolio3,
      span: "md:col-span-2 md:row-span-1",
    },
    {
      id: 6,
      title: "Corporate Website",
      desc: "Professional web presence",
      url: portfolio2,
      span: "md:row-span-2",
    },
    {
      id: 7,
      title: "Creative Design",
      desc: "Innovative visual solutions",
      url: portfolio1,
      span: "md:row-span-1",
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