import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Diamond, Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import BasicModal from "@/components/ui/modal";

// Define the props for the PricingCard component
interface PricingCardProps {
  title: string;
  price?: string;
  priceDescription?: string;
  description: string;
  features?: string[];
  buttonText: string;
  imageSrc?: string;
  imageAlt?: string;
  isUnique?: boolean;
  className?: string;
  useSparkles?: boolean;
}

// Framer Motion variants for animations
const cardVariants = {
  initial: { scale: 1, y: 0 },
  hover: {
    scale: 1.03,
    y: -5,
    boxShadow: "0px 15px 30px -5px hsl(var(--foreground) / 0.1)",
    transition: { type: "spring" as const, stiffness: 300, damping: 20 },
  },
};

const imageVariants = {
  initial: { scale: 1, rotate: 0 },
  hover: {
    scale: 1.1,
    rotate: -5,
    transition: { type: "spring" as const, stiffness: 300, damping: 20 },
  },
};

const PricingCard = React.forwardRef<HTMLDivElement, PricingCardProps & { onButtonClick?: () => void }>(
  (
    {
      className,
      title,
      price,
      priceDescription,
      description,
      features,
      buttonText,
      imageSrc,
      imageAlt,
      isUnique = false,
      useSparkles = false,
      onButtonClick,
      ...props
    },
    ref
  ) => {
    const [isExpanded, setIsExpanded] = React.useState(false);
    const visibleFeatures = features?.slice(0, 5) || [];
    const hiddenFeatures = features?.slice(5) || [];
    const hasMoreFeatures = hiddenFeatures.length > 0;

    return (
      <motion.div
        ref={ref}
        variants={cardVariants}
        initial="initial"
        whileHover="hover"
        className={cn(
          "relative flex flex-col justify-between rounded-lg border bg-card p-6 text-card-foreground shadow-sm transition-shadow duration-300",
          className
        )}
        {...props}
      >
        <div className="flex flex-col space-y-4">
          {/* Card Header with optional image */}
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xl font-semibold">{title}</h3>
              {price && (
                <div className="mt-2">
                  <span className="text-4xl font-bold">{price}</span>
                  <p className="text-sm text-muted-foreground">
                    {priceDescription}
                  </p>
                </div>
              )}
            </div>
            {imageSrc && (
              <motion.img
                src={imageSrc}
                alt={imageAlt || title}
                width={80}
                height={80}
                className="select-none"
                variants={imageVariants}
              />
            )}
          </div>

          {/* Card Description */}
          <p className="text-muted-foreground">{description}</p>

          {/* Feature List */}
          {features && (
            <div className="pt-4">
              {/* Visible Features */}
              <ul className="space-y-2">
                {visibleFeatures.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2">
                    {useSparkles ? (
                      <Sparkles className="h-4 w-4 text-primary flex-shrink-0" />
                    ) : (
                      <Diamond className="h-4 w-4 text-primary flex-shrink-0" />
                    )}
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Expandable Hidden Features */}
              {hasMoreFeatures && (
                <>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-2 mt-2 overflow-hidden"
                      >
                        {hiddenFeatures.map((feature, index) => (
                          <li key={index + 5} className="flex items-center gap-2">
                            {useSparkles ? (
                              <Sparkles className="h-4 w-4 text-primary flex-shrink-0" />
                            ) : (
                              <Diamond className="h-4 w-4 text-primary flex-shrink-0" />
                            )}
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>

                  {/* Expand/Collapse Button */}
                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="flex items-center gap-1 text-sm text-primary hover:underline mt-3 transition-colors"
                  >
                    {isExpanded ? (
                      <>
                        Show less <ChevronUp className="h-4 w-4" />
                      </>
                    ) : (
                      <>
                        Show {hiddenFeatures.length} more features <ChevronDown className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Card Footer with Button */}
        <div className="mt-6">
          <Button className="w-full" onClick={onButtonClick}>{buttonText}</Button>
        </div>
      </motion.div>
    );
  }
);
PricingCard.displayName = "PricingCard";

export default function PricingSection() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [embedKey, setEmbedKey] = React.useState(0);

  // Load Typeform script and force re-render when modal opens
  React.useEffect(() => {
    if (isModalOpen) {
      const existingScript = document.querySelector('script[src="//embed.typeform.com/next/embed.js"]');
      
      if (!existingScript) {
        const script = document.createElement('script');
        script.src = '//embed.typeform.com/next/embed.js';
        script.async = true;
        document.body.appendChild(script);
      }
      
      // Force remount of embed to reinitialize
      setEmbedKey(prev => prev + 1);
    }
  }, [isModalOpen]);

  const plans = [
    {
      title: "Starter",
      price: "₹15,000",
      priceDescription: "Starting from",
      description:
        "Perfect for startups and small businesses looking to establish their social media presence.",
      features: [
        "20 Static Graphics",
        "4 Carousel Posts",
        "2 Instagram/Facebook Reels (Basic)",
        "4 Story Graphics",
        "2 YouTube Thumbnails",
        "Basic Content Calendar",
        "2 Revision Rounds",
        "3-4 Days Turnaround",
        "Email Support",
      ],
      buttonText: "Let's Talk",
      imageSrc: "https://www.thiings.co/_next/image?url=https%3A%2F%2Flftz25oez4aqbxpq.public.blob.vercel-storage.com%2Fimage-gyoxLFpXzRRzVsgPJOKvB2r4tvzpcy.png&w=320&q=75",
      imageAlt: "Pink cherry blossom tree",
    },
    {
      title: "Professional",
      price: "₹35,000",
      priceDescription: "Starting from",
      description:
        "Ideal for growing businesses that need consistent, high-quality content with advanced features.",
      features: [
        "40 Static Graphics",
        "8 Carousel Posts",
        "6 Instagram/Facebook Reels (Advanced)",
        "8 Story Graphics",
        "6 YouTube Thumbnails",
        "2 Video Testimonial Edits",
        "4 Animated Graphics/GIFs",
        "Content Calendar with Hashtags",
        "3 Revision Rounds",
        "2-3 Days Turnaround",
        "Monthly Performance Report",
        "Email & Chat Support",
      ],
      buttonText: "Let's Talk",
      imageSrc: "https://www.thiings.co/_next/image?url=https%3A%2F%2Flftz25oez4aqbxpq.public.blob.vercel-storage.com%2Fimage-v98BP3EQdx0Yd0NkjHPnWx33WvzwGP.png&w=320&q=75",
      imageAlt: "Green fruit tree",
    },
    {
      title: "Enterprise",
      price: "₹75,000+",
      priceDescription: "Starting from",
      description:
        "For established brands requiring comprehensive content creation, custom development, and ongoing support.",
      features: [
        "80 Static Graphics",
        "15 Carousel Posts",
        "12 Instagram/Facebook Reels (Pro)",
        "15 Story Graphics",
        "12 YouTube Thumbnails",
        "6 Long-form Video Edits (3-5 min)",
        "8 Animated Graphics/GIFs",
        "4 Banner Ads",
        "2 Brand Campaign Designs",
        "Full Content Strategy",
        "Dedicated Account Manager",
        "Unlimited Revisions",
        "1-2 Days Express Turnaround",
        "All File Formats (JPG, PNG, PDF, AI, PSD, SVG)",
        "Weekly Performance Reports",
        "Priority Support (All Channels)",
      ],
      buttonText: "Let's Talk",
      imageSrc: "https://www.thiings.co/_next/image?url=https%3A%2F%2Flftz25oez4aqbxpq.public.blob.vercel-storage.com%2Fimage-gyoxLFpXzRRzVsgPJOKvB2r4tvzpcy.png&w=320&q=75",
      imageAlt: "Pink cherry blossom tree",
      useSparkles: true,
    },
  ];

  return (
    <div id="pricing" className="flex w-full items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-5xl space-y-8">
        {/* Title Section */}
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Pricing Plans
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Transparent Pricing, No Surprises
          </h1>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <PricingCard key={plan.title} {...plan} onButtonClick={() => setIsModalOpen(true)} />
          ))}
        </div>

        {/* Unique Request Card */}
        <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
           <h3 className="text-xl font-semibold">Unique Request</h3>
           <p className="mt-2 text-muted-foreground">Are you looking for something custom? Don't hesitate to contact us, and we'll help brainstorm your product to success.</p>
           <div className="mt-6">
                <Button className="w-full md:w-auto" onClick={() => setIsModalOpen(true)}>Let's Talk</Button>
           </div>
        </div>
      </div>

      {/* Typeform Modal */}
      <BasicModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Let's Talk"
        size="xl"
      >
        <div key={embedKey} className="w-full min-h-[750px]" data-tf-live="01K7PH2F49KXBXS447K7B8WDCV"></div>
      </BasicModal>
    </div>
  );
}
