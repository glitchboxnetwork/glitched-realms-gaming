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

  return (
    <div className={`ec-wrap ${className}`}>
      <svg className="svg-container" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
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

      <div className="card-container" style={{ ["--electric-border-color" as any]: color, ["--f" as any]: filterURL }}>
        <div className="inner-container">
          <div className="border-outer">
            <div className="main-card" style={backgroundImage ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}} />
          </div>
          <div className="glow-layer-1" />
          <div className="glow-layer-2" />
        </div>

        <div className="overlay-1" />
        <div className="overlay-2" />
        <div className="background-glow" />

        <div className="content-container" style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column'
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

      <style dangerouslySetInnerHTML={{
        __html: `
          .ec-wrap {
            position: relative;
            display: inline-block;
            color-scheme: light dark;
          }

          .svg-container {
            position: absolute;
            width: 0;
            height: 0;
            overflow: hidden;
          }

          .card-container {
            padding: 2px;
            border-radius: 1.5em;
            position: relative;
            --electric-light-color: oklch(from var(--electric-border-color) l c h);
            --gradient-color: oklch(from var(--electric-border-color) 0.3 calc(c / 2) h / 0.4);
            background: linear-gradient(-30deg, var(--gradient-color), transparent, var(--gradient-color)),
              linear-gradient(to bottom, oklch(0.185 0 0), oklch(0.185 0 0));
            color: oklch(0.985 0 0);
          }

          .inner-container {
            position: relative;
          }

          .border-outer {
            border: 2px solid oklch(from var(--electric-border-color) l c h / 0.5);
            border-radius: 1.5em;
            padding-right: 0.15em;
            padding-bottom: 0.15em;
          }

          .main-card {
            width: ${width};
            aspect-ratio: ${aspectRatio};
            border-radius: 1.5em;
            border: 2px solid var(--electric-border-color);
            margin-top: -4px;
            margin-left: -4px;
            filter: var(--f);
            background: oklch(0.145 0 0);
          }

          .glow-layer-1,
          .glow-layer-2,
          .overlay-1,
          .overlay-2,
          .background-glow {
            border-radius: 24px;
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
          }

          .glow-layer-1 {
            border: 2px solid oklch(from var(--electric-border-color) l c h / 0.6);
            filter: blur(1px);
          }

          .glow-layer-2 {
            border: 2px solid var(--electric-light-color);
            filter: blur(4px);
          }

          .overlay-1,
          .overlay-2 {
            mix-blend-mode: overlay;
            transform: scale(1.1);
            filter: blur(16px);
            background: linear-gradient(-30deg, white, transparent 30%, transparent 70%, white);
          }

          .overlay-1 {
            opacity: 1;
          }
          .overlay-2 {
            opacity: 0.5;
          }

          .background-glow {
            filter: blur(32px);
            transform: scale(1.1);
            opacity: 0.3;
            z-index: -1;
            background: linear-gradient(
              -30deg,
              var(--electric-light-color),
              transparent,
              var(--electric-border-color)
            );
          }

          .scrollbar-glass::before {
            content: "";
            position: absolute;
            inset: 0;
            padding: 1px;
            background: linear-gradient(
              150deg,
              rgba(255, 255, 255, 0.48) 16.73%,
              rgba(255, 255, 255, 0.08) 30.2%,
              rgba(255, 255, 255, 0.08) 68.2%,
              rgba(255, 255, 255, 0.6) 81.89%
            );
            border-radius: inherit;
            mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            mask-composite: xor;
            -webkit-mask-composite: xor;
            pointer-events: none;
          }
        `
      }} />
    </div>
  );
};

export { ElectricCard };
