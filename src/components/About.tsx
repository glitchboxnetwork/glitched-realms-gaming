import { CtaCard } from "@/components/ui/cta-card";
import BasicModal from "@/components/ui/modal";
import React from "react";

const About = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const handleGetStarted = () => {
    setIsModalOpen(true);
  };

  React.useEffect(() => {
    if (isModalOpen) {
      const script = document.createElement("script");
      script.src = "//embed.typeform.com/next/embed.js";
      script.async = true;
      document.body.appendChild(script);

      return () => {
        document.body.removeChild(script);
      };
    }
  }, [isModalOpen]);

  return (
    <>
      <section id="about" className="py-0 px-4 bg-muted/20">
        <div className="container-custom">
          <CtaCard
            imageSrc="https://res.cloudinary.com/dsbups4jj/image/upload/v1743439061/Glitched%20Realms%20Shop/b3ccj9kg2czdksgfo4a2.jpg"
            title="Want to play privately with friends?"
            description="Get your own server now!"
            buttonText="Get Started"
            onButtonClick={handleGetStarted}
          />
        </div>
      </section>

      <BasicModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Get Your Server"
        size="full"
      >
        <div data-tf-live="01K8JX9QJSPQD8XNZ5MDX616TV" style={{ minHeight: "600px" }}></div>
      </BasicModal>
    </>
  );
};

export default About;