import { StaticBentoItem as BentoItem } from "@/components/ui/static-bento-item";
import { Code, Smartphone, Palette, Search, Target, Users } from "lucide-react";

const Services = () => {
  return (
    <section id="services" className="aurora-container aurora-bento-scoped section-padding">
      <div className="w-full max-w-6xl z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            What We Do Best
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Innovative solutions for the modern web, crafted with precision and creativity.
          </p>
        </div>

        <div className="bento-grid">
          <BentoItem className="col-span-2 row-span-2 flex flex-col justify-between">
            <div>
              <div className="flex items-center mb-4">
                <Palette className="h-8 w-8 text-accent mr-3" />
                <h3 className="text-2xl font-bold text-foreground">Branding & Identity</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                We build memorable brands that connect with your audience and stand the test of time. 
                From logo design to complete visual identity systems.
              </p>
            </div>
            <div className="mt-4 h-48 bg-muted/20 rounded-lg flex items-center justify-center text-muted-foreground border border-border/30">
              <div className="text-center">
                <Palette className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <span className="text-sm">Visual Identity Showcase</span>
              </div>
            </div>
          </BentoItem>

          <BentoItem>
            <div className="flex items-center mb-3">
              <Code className="h-6 w-6 text-accent mr-2" />
              <h3 className="text-xl font-bold text-foreground">Web Development</h3>
            </div>
            <p className="text-muted-foreground text-sm">
              Crafting intuitive and beautiful user experiences with cutting-edge technology and modern frameworks.
            </p>
          </BentoItem>

          <BentoItem>
            <div className="flex items-center mb-3">
              <Smartphone className="h-6 w-6 text-accent mr-2" />
              <h3 className="text-xl font-bold text-foreground">Mobile Apps</h3>
            </div>
            <p className="text-muted-foreground text-sm">
              From concept to launch, we develop native and hybrid mobile applications that users love.
            </p>
          </BentoItem>

          <BentoItem className="row-span-2 col-span-full-mobile">
            <div className="flex items-center mb-3">
              <Users className="h-6 w-6 text-accent mr-2" />
              <h3 className="text-xl font-bold text-foreground">Our Philosophy</h3>
            </div>
            <p className="text-muted-foreground text-sm mb-4">
              We believe in a collaborative process, where transparency and communication lead to outstanding results. 
              Your success is our mission.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-sm text-muted-foreground">
                <Target className="h-4 w-4 mr-2 text-accent" />
                <span>Goal-oriented approach</span>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Users className="h-4 w-4 mr-2 text-accent" />
                <span>Collaborative partnership</span>
              </div>
            </div>
          </BentoItem>

          <BentoItem className="col-span-2">
            <div className="flex items-center mb-3">
              <Search className="h-6 w-6 text-accent mr-2" />
              <h3 className="text-xl font-bold text-foreground">SEO & Digital Marketing</h3>
            </div>
            <p className="text-muted-foreground text-sm">
              Drive organic traffic and grow your online presence with data-driven strategies and proven marketing techniques.
            </p>
          </BentoItem>
        </div>
      </div>
    </section>
  );
};

export default Services;