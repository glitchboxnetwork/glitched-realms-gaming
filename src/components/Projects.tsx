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
      title: "Product Launch Video",
      desc: "Cinematic promotional content",
      url: "https://res.cloudinary.com/djxzpihss/image/upload/v1761128371/2_fyeoqz.jpg",
      span: "md:row-span-1",
    },
    {
      id: 3,
      title: "E-commerce Website",
      desc: "Responsive online store",
      url: "https://res.cloudinary.com/djxzpihss/image/upload/v1761128376/3_stxfmj.jpg",
      span: "md:row-span-1",
    },
    {
      id: 4,
      title: "Animation Storyboard",
      desc: "Frame-by-frame planning",
      url: "https://res.cloudinary.com/djxzpihss/video/upload/v1761215072/Card_Shorts_ufbava.webm",
      coverUrl: "https://res.cloudinary.com/djxzpihss/image/upload/v1761128818/combined11_cover_vmw2zr.jpg",
      isVideo: true,
      span: "md:row-span-2",
    },
    {
      id: 5,
      title: "Marketing Campaign",
      desc: "Multi-channel design assets",
      url: "https://res.cloudinary.com/dsbups4jj/image/upload/f_auto,q_auto/v1/GlitchBox/Corporate/uehx2voomfur3yr5w473",
      span: "md:col-span-2 md:row-span-1",
    },
    {
      id: 6,
      title: "Corporate Website",
      desc: "Professional web presence",
      url: "https://images.unsplash.com/photo-1758640920659-0bb864175983?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzNHx8fGVufDB8fHx8fA%3D%3D",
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