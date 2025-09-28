import { Code, Palette, Smartphone, Globe, Database, Zap } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <Code className="h-8 w-8" />,
      title: "Custom Development",
      description: "Bespoke web applications built with cutting-edge technologies and scalable architecture.",
      features: ["React & Next.js", "Node.js & Python", "Cloud Architecture", "API Development"]
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: "Creative Design",
      description: "Stunning visual experiences that capture your brand essence and engage your audience.",
      features: ["UI/UX Design", "Brand Identity", "Motion Graphics", "Digital Art"]
    },
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: "Mobile Solutions",
      description: "Native and cross-platform mobile apps that deliver exceptional user experiences.",
      features: ["iOS & Android", "React Native", "Progressive Web Apps", "App Store Optimization"]
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Digital Strategy",
      description: "Data-driven strategies that transform your digital presence and accelerate growth.",
      features: ["Market Analysis", "User Research", "Growth Hacking", "Performance Optimization"]
    },
    {
      icon: <Database className="h-8 w-8" />,
      title: "Data & Analytics",
      description: "Powerful insights from your data to drive intelligent business decisions.",
      features: ["Business Intelligence", "Machine Learning", "Data Visualization", "Predictive Analytics"]
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Automation",
      description: "Streamline operations with intelligent automation and workflow optimization.",
      features: ["Process Automation", "AI Integration", "Workflow Design", "System Integration"]
    }
  ];

  return (
    <section id="services" className="section-padding bg-muted/30">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              What We Do Best
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We combine technical expertise with creative vision to deliver solutions 
            that don't just meet expectations—they exceed them.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="card-premium group hover:scale-105 transition-all duration-500"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-2xl mb-6 text-white group-hover:animate-pulse-glow">
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-semibold mb-4 text-foreground">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li 
                    key={featureIndex}
                    className="flex items-center text-sm text-muted-foreground"
                  >
                    <div className="w-2 h-2 bg-accent rounded-full mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary to-accent rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-lg text-muted-foreground mb-6">
            Ready to transform your digital presence?
          </p>
          <button 
            onClick={() => {
              const element = document.getElementById("contact");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-hero"
          >
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;