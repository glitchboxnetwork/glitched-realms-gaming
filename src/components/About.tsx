import { Palette, Video, FileText, Globe, Zap } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: <Palette className="h-8 w-8" />,
      title: "Graphic Design",
      description: "Stunning visuals that capture your brand essence and communicate your message with impact."
    },
    {
      icon: <Video className="h-8 w-8" />,
      title: "Video Editing",
      description: "Professional editing that transforms raw footage into compelling stories that engage your audience."
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: "Storyboarding",
      description: "Detailed visual planning that ensures every frame aligns perfectly with your creative vision."
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Website Design",
      description: "Beautiful, responsive websites that provide exceptional user experiences and drive conversions."
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Workflow Automation",
      description: "Smart automation solutions that streamline operations and boost productivity across your organization."
    }
  ];

  const team = [
    {
      name: "Creative Excellence",
      description: "Award-winning designers and storytellers who bring your vision to life",
      percentage: "98%"
    },
    {
      name: "Technical Mastery",
      description: "Expert developers and automation specialists delivering cutting-edge solutions",
      percentage: "95%"
    },
    {
      name: "Client Satisfaction", 
      description: "Dedicated to exceeding expectations and building long-term partnerships",
      percentage: "97%"
    }
  ];

  return (
    <section id="about" className="section-padding bg-muted/20">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-primary">
              Why Choose GlitchBox
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're a full-service creative studio specializing in design, video, and digital solutions 
            that help businesses tell their story and streamline their operations.
          </p>
        </div>

        {/* Company Story */}
        <div className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-foreground">
                Creating Visual Stories That Connect
              </h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  We specialize in bringing brands to life through compelling visual content 
                  and intelligent digital solutions. From eye-catching graphic designs to 
                  engaging video content, we create experiences that resonate with your audience.
                </p>
                <p>
                  Our team of creative professionals combines artistic vision with technical 
                  expertise to deliver projects that exceed expectations. Whether it's designing 
                  a stunning website, editing a promotional video, or automating your workflows, 
                  we bring dedication and innovation to every project.
                </p>
                <p>
                  What makes us different? We don't just execute—we collaborate. We take time 
                  to understand your goals, your audience, and your vision, ensuring every 
                  deliverable aligns perfectly with your brand identity and business objectives.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {team.map((item, index) => (
                <div key={index} className="card-premium">
                  <div className="text-3xl font-bold text-accent mb-2">{item.percentage}</div>
                  <div className="font-semibold text-foreground mb-2">{item.name}</div>
                  <div className="text-sm text-muted-foreground">{item.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-3xl font-bold text-center mb-12">What We Offer</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center group"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-secondary rounded-2xl mb-6 mx-auto text-white group-hover:animate-pulse-glow transition-all duration-300">
                  {value.icon}
                </div>
                <h4 className="text-xl font-semibold mb-4 text-foreground">
                  {value.title}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 pt-16 border-t border-border/50">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-accent mb-2">
                10+
              </div>
              <div className="text-muted-foreground">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-secondary mb-2">
                300+
              </div>
              <div className="text-muted-foreground">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">
                150+
              </div>
              <div className="text-muted-foreground">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">
                5
              </div>
              <div className="text-muted-foreground">Core Services</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;