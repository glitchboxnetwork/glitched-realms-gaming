import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 lg:bottom-8 lg:right-8 w-12 h-12 lg:w-14 lg:h-14
                     bg-gradient-to-br from-[#00d4ff] to-[#00ff88] rounded-full
                     flex items-center justify-center shadow-lg hover:shadow-xl
                     hover:scale-110 active:scale-95 transition-all duration-300
                     border border-white/20"
          aria-label="Back to top"
        >
          <ArrowUp className="text-white" size={24} />
        </button>
      )}
    </>
  );
};

export default BackToTop;
