import { AnimatedReviewCards } from "@/components/ui/animated-review-card";

const reviews = [
  {
    id: 1,
    name: "Sarah Mitchell",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces",
    text: "Working with this agency transformed our digital presence. Their strategic approach and creative execution exceeded our expectations, delivering measurable results that drove real business growth.",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces",
    text: "The team's professionalism and attention to detail impressed us from day one. They delivered a solution that perfectly aligned with our brand vision and business objectives.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=faces",
    text: "An exceptional partner for innovation. Their ability to translate complex requirements into elegant, user-friendly solutions has been instrumental in our digital transformation journey.",
    rating: 5,
  },
];

const Reviews = () => {
  return (
    <section className="w-full py-16 sm:py-24 bg-background px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12 space-y-4">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Client Testimonials
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
            Trusted by Industry Leaders
          </h2>
          <p className="mt-4 text-base text-muted-foreground max-w-2xl mx-auto sm:text-lg">
            Discover how we've helped businesses transform their digital presence and achieve measurable success through innovative solutions and strategic partnerships.
          </p>
        </div>

        <AnimatedReviewCards
          reviews={reviews}
          interactionType="drag"
          theme="default"
        />
      </div>
    </section>
  );
};

export default Reviews;
