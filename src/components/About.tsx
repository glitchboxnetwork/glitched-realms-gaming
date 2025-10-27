import { CtaCard } from "@/components/ui/cta-card";

const About = () => {
  const handleEmailSubmit = (email: string) => {
    console.log("Server request submitted:", email);
    // Add your email submission logic here
  };

  return (
    <section id="about" className="section-padding bg-muted/20">
      <div className="container-custom">
        <CtaCard
          imageSrc="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&h=600&fit=crop"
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