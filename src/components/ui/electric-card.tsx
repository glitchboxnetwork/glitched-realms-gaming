"use client";

import React, { useMemo } from "react";

type Variant = "swirl" | "hue";

export type ElectricCardProps = {
  /** Visual style: "swirl" = displacement + traveling turbulence; "hue" = animated hue turbulence */
  variant?: Variant;
  /** Accent / border color (any valid CSS color). */
  color?: string;
  /** Badge text in the top pill. */
  badge?: string;
  /** Title text. */
  title?: string;
  /** Description text. */
  description?: string;

  /** Fixed card width (e.g. "22rem", "360px"). Default is 22rem (matches your demo). */
  width?: string;
  /** Aspect ratio of the card (e.g. "7 / 10", "3 / 4"). */
  aspectRatio?: string;

  /** Background image URL */
  backgroundImage?: string;

  /** Extra class names for the outer wrapper (optional). */
  className?: string;
};

/**
 * ElectricCard
 * Animated, dramatic glass/electric card with SVG filters and layered glow.
 *
 * Render multiple instances safely — filter IDs are unique per component.
 */
const ElectricCard = ({
  variant = "swirl",
  color = "#dd8448",
  badge = "Dramatic",
  title = "Original",
  description = "In case you'd like to emphasize something very dramatically.",
  width = "22rem",
  aspectRatio = "7 / 10",
  backgroundImage,
  className = "",
}: ElectricCardProps) => {
  const ids = useMemo(() => {
    const key = Math.random().toString(36).slice(2, 8);
    return {
      swirl: `swirl-${key}`,
      hue: `hue-${key}`,
    };
  }, []);

  const filterURL = variant === "hue" ? `url(#${ids.hue})` : `url(#${ids.swirl})`;
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div 
      className={`${className} group`} 
      style={{ position: 'relative', display: 'block', width: '100%', cursor: 'pointer' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <svg style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <filter id={ids.swirl} colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise1" seed="1" />
            <feOffset in="noise1" dx="0" dy="0" result="offsetNoise1">
              <animate attributeName="dy" values="700; 0" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>

            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise2" seed="1" />
            <feOffset in="noise2" dx="0" dy="0" result="offsetNoise2">
              <animate attributeName="dy" values="0; -700" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>

            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise3" seed="2" />
            <feOffset in="noise3" dx="0" dy="0" result="offsetNoise3">
              <animate attributeName="dx" values="490; 0" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>

            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise4" seed="2" />
            <feOffset in="noise4" dx="0" dy="0" result="offsetNoise4">
              <animate attributeName="dx" values="0; -490" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>

            <feComposite in="offsetNoise1" in2="offsetNoise2" result="part1" />
            <feComposite in="offsetNoise3" in2="offsetNoise4" result="part2" />
            <feBlend in="part1" in2="part2" mode="color-dodge" result="combinedNoise" />

            <feDisplacementMap
              in="SourceGraphic"
              in2="combinedNoise"
              scale="30"
              xChannelSelector="R"
              yChannelSelector="B"
            />
          </filter>

          <filter id={ids.hue} colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="7" />
            <feColorMatrix type="hueRotate" result="pt1">
              <animate attributeName="values" values="0;360;" dur=".6s" repeatCount="indefinite" calcMode="paced" />
            </feColorMatrix>
            <feComposite />
            <feTurbulence type="turbulence" baseFrequency="0.03" numOctaves="7" seed="5" />
            <feColorMatrix type="hueRotate" result="pt2">
              <animate
                attributeName="values"
                values="0; 333; 199; 286; 64; 168; 256; 157; 360;"
                dur="5s"
                repeatCount="indefinite"
                calcMode="paced"
              />
            </feColorMatrix>
            <feBlend in="pt1" in2="pt2" mode="normal" result="combinedNoise" />
            <feDisplacementMap in="SourceGraphic" scale="30" xChannelSelector="R" yChannelSelector="B" />
          </filter>
        </defs>
      </svg>

      <div style={{
        position: 'relative',
        padding: '2px',
        borderRadius: '1.5em',
        background: `linear-gradient(-30deg, ${color}33, transparent, ${color}33), linear-gradient(to bottom, oklch(0.185 0 0), oklch(0.185 0 0))`,
        color: 'oklch(0.985 0 0)'
      }}>
        <div style={{ position: 'relative' }}>
          <div style={{
            border: `2px solid ${color}80`,
            borderRadius: '1.5em',
            paddingRight: '0.15em',
            paddingBottom: '0.15em'
          }}>
            <div style={{
              position: 'relative',
              width: '100%',
              aspectRatio: aspectRatio,
              borderRadius: '1.5em',
              marginTop: '-4px',
              marginLeft: '-4px',
              overflow: 'hidden',
              background: 'oklch(0.145 0 0)'
            }}>
              {/* Blurred background fill to avoid letterboxing without cropping the main image */}
              {backgroundImage && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `url(${backgroundImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'blur(20px) brightness(0.8)',
                    transform: 'scale(1.1)'
                  }}
                />
              )}
              {backgroundImage && (
                <img 
                  src={backgroundImage} 
                  alt={title}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    display: 'block',
                    transition: 'filter 0.3s ease'
                  }}
                />
              )}
              {/* Dim overlay only on hover */}
              <div style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.85)',
                transition: 'opacity 0.3s ease',
                opacity: isHovered ? 1 : 0,
                pointerEvents: 'none'
              }} />
              <div style={{
                position: 'absolute',
                inset: 0,
                border: `2px solid ${color}`,
                borderRadius: '1.5em',
                filter: filterURL,
                pointerEvents: 'none'
              }} />
            </div>
          </div>
          <div style={{
            borderRadius: '24px',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            border: `2px solid ${color}99`,
            filter: 'blur(1px)',
            pointerEvents: 'none'
          }} />
          <div style={{
            borderRadius: '24px',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            border: `2px solid ${color}`,
            filter: 'blur(4px)',
            pointerEvents: 'none'
          }} />
        </div>

        <div style={{
          borderRadius: '24px',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          mixBlendMode: 'overlay',
          transform: 'scale(1.1)',
          filter: 'blur(16px)',
          background: 'linear-gradient(-30deg, white, transparent 30%, transparent 70%, white)',
          opacity: 1,
          pointerEvents: 'none'
        }} />
        <div style={{
          borderRadius: '24px',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          mixBlendMode: 'overlay',
          transform: 'scale(1.1)',
          filter: 'blur(16px)',
          background: 'linear-gradient(-30deg, white, transparent 30%, transparent 70%, white)',
          opacity: 0.5,
          pointerEvents: 'none'
        }} />
        <div style={{
          borderRadius: '24px',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          filter: 'blur(32px)',
          transform: 'scale(1.1)',
          opacity: 0.3,
          zIndex: -1,
          background: `linear-gradient(-30deg, ${color}, transparent, ${color})`,
          pointerEvents: 'none'
        }} />

        <div className="content-container" style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.3s ease',
          pointerEvents: 'none'
        }}>
          <div className="content-top" style={{
            display: 'flex',
            flexDirection: 'column',
            padding: '48px',
            paddingBottom: '16px',
            height: '100%'
          }}>
            <div className="scrollbar-glass" style={{
              background: 'radial-gradient(47.2% 50% at 50.39% 88.37%, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0) 100%), rgba(255, 255, 255, 0.04)',
              position: 'relative',
              transition: 'background 0.3s ease',
              borderRadius: '14px',
              width: 'fit-content',
              height: 'fit-content',
              padding: '0.5em 1em',
              textTransform: 'uppercase',
              fontWeight: 'bold',
              fontSize: '0.85em',
              color: 'rgba(255, 255, 255, 0.8)'
            }}>
              {badge}
            </div>
            <p className="title" style={{
              fontSize: '2.25em',
              fontWeight: 500,
              marginTop: 'auto'
            }}>
              {title}
            </p>
          </div>

          <hr className="divider" style={{
            marginTop: 'auto',
            border: 'none',
            height: '1px',
            backgroundColor: 'currentColor',
            opacity: 0.1,
            maskImage: 'linear-gradient(to right, transparent, black, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black, transparent)'
          }} />

          <div className="content-bottom" style={{
            display: 'flex',
            flexDirection: 'column',
            padding: '48px',
            paddingTop: '16px'
          }}>
            <p className="description" style={{ opacity: 0.5 }}>{description}</p>
          </div>
        </div>
      </div>

    </div>
  );
};

export { ElectricCard };
