import { ExternalLink, ArrowRight } from "lucide-react";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Digital Art Platform",
      category: "Creative Technology",
      description: "A revolutionary platform connecting digital artists with collectors through blockchain technology and AI-powered curation.",
      image: project1,
      tags: ["React", "Web3", "AI", "Blockchain"],
      metrics: {
        users: "50K+ Active Users",
        growth: "300% Revenue Growth",
        time: "6 Months Development"
      }
    },
    {
      id: 2,
      title: "Enterprise Mobile App",
      category: "Mobile Development",
      description: "Streamlined workforce management solution serving Fortune 500 companies with advanced analytics and real-time collaboration.",
      image: project2,
      tags: ["React Native", "Analytics", "Cloud", "Security"],
      metrics: {
        users: "100K+ Enterprise Users",
        growth: "85% Efficiency Increase",
        time: "8 Months Development"
      }
    },
    {
      id: 3,
      title: "AI-Powered Dashboard",
      category: "Data Visualization",
      description: "Intelligent business intelligence platform that transforms complex data into actionable insights with predictive analytics.",
      image: project3,
      tags: ["AI/ML", "Python", "D3.js", "Big Data"],
      metrics: {
        users: "25K+ Business Users",
        growth: "200% Decision Speed",
        time: "10 Months Development"
      }
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              Creative Showcase
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our latest projects where innovation meets execution. 
            Each solution is crafted with precision and passion.
          </p>
        </div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } gap-12 items-center`}
            >
              {/* Project Image */}
              <div className="w-full lg:w-1/2">
                <div className="project-card group">
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-6 left-6 right-6 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100">
                      <div className="flex items-center justify-between text-white">
                        <span className="font-semibold">{project.category}</span>
                        <ExternalLink className="h-5 w-5" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div>
                  <div className="text-accent font-semibold mb-2">{project.category}</div>
                  <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                    {project.title}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-3">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-4 py-2 bg-muted/50 text-muted-foreground rounded-full text-sm font-medium border border-border/50 hover:border-accent/50 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
                  <div className="text-center sm:text-left">
                    <div className="text-sm text-muted-foreground">{Object.keys(project.metrics)[0].replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</div>
                    <div className="font-semibold text-accent">{Object.values(project.metrics)[0]}</div>
                  </div>
                  <div className="text-center sm:text-left">
                    <div className="text-sm text-muted-foreground">{Object.keys(project.metrics)[1].replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</div>
                    <div className="font-semibold text-secondary">{Object.values(project.metrics)[1]}</div>
                  </div>
                  <div className="text-center sm:text-left">
                    <div className="text-sm text-muted-foreground">{Object.keys(project.metrics)[2].replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</div>
                    <div className="font-semibold text-primary">{Object.values(project.metrics)[2]}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-20 p-12 bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 rounded-3xl border border-border/50">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Create Something Amazing?
          </h3>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Let's discuss your project and explore how we can bring your vision to life 
            with cutting-edge technology and creative excellence.
          </p>
          <button 
            onClick={scrollToContact}
            className="btn-hero group"
          >
            Start Your Project
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;