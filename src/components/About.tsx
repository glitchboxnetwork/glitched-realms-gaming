import { Award, Users, Target, Lightbulb } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: "Innovation First",
      description: "We stay ahead of the curve, embracing cutting-edge technologies and methodologies to deliver solutions that set new standards."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Client Partnership",
      description: "Your success is our success. We work as an extension of your team, deeply understanding your goals and challenges."
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Excellence Driven",
      description: "Quality isn't negotiable. Every project undergoes rigorous testing and refinement to ensure exceptional results."
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Results Focused",
      description: "We measure success by your metrics. Every solution is designed to deliver measurable business impact."
    }
  ];

  const team = [
    {
      name: "Technical Excellence",
      description: "Senior developers and architects with deep expertise across modern tech stacks",
      percentage: "95%"
    },
    {
      name: "Creative Vision",
      description: "Award-winning designers who understand both aesthetics and user psychology",
      percentage: "92%"
    },
    {
      name: "Strategic Thinking", 
      description: "Business analysts who translate complex requirements into actionable solutions",
      percentage: "98%"
    }
  ];

  return (
    <section id="about" className="section-padding bg-muted/20">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Why Choose GlitchBox
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're not just another development agency. We're your strategic partner 
            in digital transformation, combining technical mastery with creative brilliance.
          </p>
        </div>

        {/* Company Story */}
        <div className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-foreground">
                Crafting Digital Excellence Since Day One
              </h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded with a vision to bridge the gap between cutting-edge technology 
                  and creative storytelling, GlitchBox has evolved into a premium digital 
                  solutions partner trusted by industry leaders worldwide.
                </p>
                <p>
                  Our multidisciplinary team combines technical expertise with creative 
                  vision, delivering solutions that don't just function—they inspire. 
                  From Fortune 500 enterprises to innovative startups, we've helped 
                  transform ideas into market-leading digital experiences.
                </p>
                <p>
                  What sets us apart? We think like entrepreneurs, design like artists, 
                  and build like engineers. This unique approach ensures every project 
                  delivers exceptional value and measurable results.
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

        {/* Values */}
        <div>
          <h3 className="text-3xl font-bold text-center mb-12">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center group"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-2xl mb-6 mx-auto text-white group-hover:animate-pulse-glow transition-all duration-300">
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
              <div className="text-4xl font-bold bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent mb-2">
                15+
              </div>
              <div className="text-muted-foreground">Years of Innovation</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent mb-2">
                500+
              </div>
              <div className="text-muted-foreground">Projects Delivered</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                50+
              </div>
              <div className="text-muted-foreground">Team Members</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent mb-2">
                25+
              </div>
              <div className="text-muted-foreground">Countries Served</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;