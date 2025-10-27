"use client";

import * as React from "react";
import { Share2, X, Activity } from "lucide-react";
import { FaDiscord } from "react-icons/fa6";

type Platform = "discord" | "status";

export interface SocialLink {
  platform: Platform;
  href: string;
}

export interface SocialLinksProps {
  links: SocialLink[];
  showOnMobile?: boolean;
  /**
   * Custom Tailwind color class or raw CSS color
   * Example: "bg-slate-700" | "#00ff00" | "rgb(0,255,0)"
   */
  floatingButtonColor?: string;
}

interface PlatformStyle {
  label: string;
  icon: React.ComponentType<any>;
  gradient: string;
  hoverGradient: string;
}

const PLATFORM_STYLES: Record<Platform, PlatformStyle> = {
  discord: {
    label: "Discord",
    icon: FaDiscord,
    gradient: "from-[#5865F2] to-[#7289DA]",
    hoverGradient: "from-[#7289DA] to-[#99AAF5]",
  },
  status: {
    label: "Server Status",
    icon: Activity,
    gradient: "from-[#00ff88] to-[#00d4ff]",
    hoverGradient: "from-[#00d4ff] to-[#00ff88]",
  },
};

export const SocialLinks: React.FC<SocialLinksProps> = ({
  links,
  showOnMobile = true,
  floatingButtonColor = "bg-[#5865F2]",
}) => {
  const [hoveredPlatform, setHoveredPlatform] = React.useState<Platform | null>(
    null
  );
  const [mobileDockOpen, setMobileDockOpen] = React.useState(false);
  const [hideOnMobile, setHideOnMobile] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      // Only check on mobile/tablet
      if (window.innerWidth >= 1024) {
        setHideOnMobile(false);
        return;
      }

      const footer = document.getElementById("footer");
      if (!footer) return;

      const footerRect = footer.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Hide when footer is visible in viewport
      if (footerRect.top < windowHeight) {
        setHideOnMobile(true);
      } else {
        setHideOnMobile(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <>
      {/* ===== Desktop View ===== */}
      <div
        className={`${
          showOnMobile ? "hidden lg:flex" : "hidden md:flex"
        } flex-col fixed top-[45%] -translate-y-1/2 left-0 z-40`}
      >
        <ul className="space-y-3">
          {links.map(({ platform, href }) => {
            const style = PLATFORM_STYLES[platform];
            if (!style) return null;
            const Icon = style.icon;

            return (
              <li
                key={platform}
                onMouseEnter={() => setHoveredPlatform(platform)}
                onMouseLeave={() => setHoveredPlatform(null)}
                className="group"
              >
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between w-44 h-14 px-4 ml-[-120px]
                             group-hover:ml-[-10px] transition-all duration-500 ease-out
                             rounded-r-xl relative overflow-hidden border border-border
                             bg-[hsl(var(--card))] shadow-md hover:shadow-lg"
                >
                  {/* Gradient Overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${
                      hoveredPlatform === platform
                        ? style.hoverGradient
                        : style.gradient
                    } opacity-90 transition-all duration-500`}
                  />

                  {/* Label */}
                  <span className="relative z-10 text-white font-semibold tracking-wide text-sm group-hover:tracking-widest transition-all duration-300">
                    {style.label}
                  </span>

                  {/* Icon */}
                  <Icon
                    size={22}
                    className="relative z-10 text-white drop-shadow-sm group-hover:scale-125 transition-transform duration-500"
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* ===== Mobile Floating Dock ===== */}
      {showOnMobile && !hideOnMobile && (
        <div className="lg:hidden fixed bottom-6 right-6 z-50">
          {mobileDockOpen && (
            <div
              className="fixed inset-0 bg-[hsl(var(--background)/0.6)] backdrop-blur-sm"
              onClick={() => setMobileDockOpen(false)}
            />
          )}

          <div className="relative">
            {/* Floating Icons */}
            <div
              className={`absolute bottom-20 right-0 flex flex-col-reverse gap-3 transition-all duration-500 ${
                mobileDockOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8 pointer-events-none"
              }`}
            >
              {links.map(({ platform, href }, index) => {
                const style = PLATFORM_STYLES[platform];
                if (!style) return null;
                const Icon = style.icon;
                return (
                  <a
                    key={platform}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative ml-auto"
                    style={{
                      transitionDelay: mobileDockOpen ? `${index * 50}ms` : "0ms",
                    }}
                  >
                    <div
                      className={`w-14 h-14 rounded-full bg-gradient-to-br ${style.gradient}
                                 flex items-center justify-center shadow-lg hover:scale-110
                                 transition-transform duration-300 border border-border`}
                    >
                      <Icon size={22} className="text-white" />
                    </div>

                    {/* Tooltip */}
                    <div className="absolute top-1/2 -translate-y-1/2 right-16
                                    bg-[hsl(var(--popover))] text-[hsl(var(--popover-foreground))]
                                    text-xs font-medium px-3 py-1.5 rounded-md shadow-md
                                    opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {style.label}
                      <div className="absolute top-1/2 -translate-y-1/2 -right-1 w-2 h-2 bg-[hsl(var(--popover))] rotate-45" />
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Floating Button */}
            <button
              onClick={() => setMobileDockOpen(!mobileDockOpen)}
              className={`relative flex items-center justify-center w-16 h-16 rounded-full shadow-2xl active:scale-95
                         transition-all duration-300 border border-border overflow-hidden ${floatingButtonColor}`}
              aria-label="Toggle social links"
            >
              <div className="relative z-10">
                {mobileDockOpen ? (
                  <X size={24} className="text-white" />
                ) : (
                  <Share2 size={24} className="text-white" />
                )}
              </div>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default SocialLinks;
