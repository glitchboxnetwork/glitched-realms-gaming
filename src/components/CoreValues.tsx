import { ServiceCarousel, type Service } from "@/components/ui/services-card";
import { Palette, Video, FileText, Globe, Zap } from "lucide-react";

const CoreValues = () => {
  const values: Service[] = [
    {
      number: "001",
      title: "Graphic Design",
      description: "Transform your brand with stunning visuals. From logos to complete brand identities, we create designs that captivate and communicate.",
      icon: Palette,
      gradient: "from-purple-100 to-purple-200 dark:from-purple-900/50 dark:to-purple-800/50",
    },
    {
      number: "002", 
      title: "Video Editing",
      description: "Bring your stories to life with professional video editing. Engaging content that captures attention and drives results.",
      icon: Video,
      gradient: "from-blue-100 to-blue-200 dark:from-blue-900/50 dark:to-blue-800/50",
    },
    {
      number: "003",
      title: "Storyboarding", 
      description: "Visualize your narrative before production. Detailed storyboards that ensure your vision is perfectly captured on screen.",
      icon: FileText,
      gradient: "from-green-100 to-green-200 dark:from-green-900/50 dark:to-green-800/50",
    },
    {
      number: "004",
      title: "Website Designing",
      description: "Build your digital presence with responsive, user-friendly websites that convert visitors into customers.",
      icon: Globe,
      gradient: "from-orange-100 to-orange-200 dark:from-orange-900/50 dark:to-orange-800/50",
    },
    {
      number: "005",
      title: "Workflow Automation",
      description: "Streamline your operations with intelligent automation. Save time and reduce errors with custom workflow solutions.",
      icon: Zap,
      gradient: "from-pink-100 to-pink-200 dark:from-pink-900/50 dark:to-pink-800/50",
    },
  ];

  return (
    <section id="core-values" className="section-padding bg-background">
      <div className="w-full max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive creative and technical solutions to elevate your brand and streamline your business.
          </p>
        </div>
        <ServiceCarousel services={values} />
      </div>
    </section>
  );
};

export default CoreValues;