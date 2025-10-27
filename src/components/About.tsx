import { CtaCard } from "@/components/ui/cta-card";

const About = () => {
  const handleEmailSubmit = (email: string) => {
    console.log("Server request submitted:", email);
    // Add your email submission logic here
  };

  return (
    <section id="about" className="py-0 px-4 bg-muted/20">
      <div className="container-custom">
        <CtaCard
          imageSrc="https://res.cloudinary.com/dsbups4jj/image/upload/v1743439061/Glitched%20Realms%20Shop/b3ccj9kg2czdksgfo4a2.jpg"
          title="Want to play privately with few friends?"
          description="Get your own server now!"
          inputPlaceholder="Enter your email"
          buttonText="Get Started"
          onButtonClick={handleEmailSubmit}
        />
      </div>
    </section>
  );
};

export default About;