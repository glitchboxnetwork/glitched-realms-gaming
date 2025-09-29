import { ServiceCarousel, type Service } from "@/components/ui/services-card";
import { Lightbulb, Users, Award, Target } from "lucide-react";

const CoreValues = () => {
  const values: Service[] = [
    {
      number: "001",
      title: "Innovation First",
      description: "We stay ahead of the curve, embracing cutting-edge technologies and methodologies to deliver solutions that set new standards.",
      icon: Lightbulb,
      gradient: "from-purple-100 to-purple-200 dark:from-purple-900/50 dark:to-purple-800/50",
    },
    {
      number: "002", 
      title: "Client Partnership",
      description: "Your success is our success. We work as an extension of your team, deeply understanding your goals and challenges.",
      icon: Users,
      gradient: "from-blue-100 to-blue-200 dark:from-blue-900/50 dark:to-blue-800/50",
    },
    {
      number: "003",
      title: "Excellence Driven", 
      description: "Quality isn't negotiable. Every project undergoes rigorous testing and refinement to ensure exceptional results.",
      icon: Award,
      gradient: "from-green-100 to-green-200 dark:from-green-900/50 dark:to-green-800/50",
    },
    {
      number: "004",
      title: "Results Focused",
      description: "We measure success by your metrics. Every solution is designed to deliver measurable business impact.",
      icon: Target,
      gradient: "from-orange-100 to-orange-200 dark:from-orange-900/50 dark:to-orange-800/50",
    },
  ];

  return (
    <section id="core-values" className="section-padding bg-background">
      <div className="w-full max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Our Core Values
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The principles that drive everything we do and guide our relationships with clients and partners.
          </p>
        </div>
        <ServiceCarousel services={values} />
      </div>
    </section>
  );
};

export default CoreValues;