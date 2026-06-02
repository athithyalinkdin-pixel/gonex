"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface ParallaxVideoProps {
  src: string;
  /** opacity of the video layer 0-1 */
  opacity?: number;
  /** how fast the parallax shifts — positive = slower than scroll, negative = faster */
  speed?: number;
  /** extra overlay gradient class */
  overlayClass?: string;
  children: React.ReactNode;
  className?: string;
  /** height in viewport units */
  heightVh?: number;
}

/**
 * Full-bleed parallax video section.
 * The video translates on the Y axis driven by scroll position,
 * creating a crisp layered depth effect.
 */
export function ParallaxVideoSection({
  src,
  opacity = 0.35,
  speed = 0.25,
  overlayClass = "overlay-dark",
  children,
  className = "",
  heightVh = 100,
}: ParallaxVideoProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const parallaxShift = `${Math.abs(speed) * 60}%`;
  const parallaxRange = speed >= 0
    ? [`-${parallaxShift}`, parallaxShift]
    : [parallaxShift, `-${parallaxShift}`];
  const rawY = useTransform(scrollYProgress, [0, 1], parallaxRange);
  // Spring-smoothed for buttery feel
  const smoothY = useSpring(rawY, { stiffness: 60, damping: 20, mass: 0.8 });

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden grid-texture ${className}`}
      style={{ minHeight: `${heightVh}vh` }}
    >
      {/* Parallax video */}
      <motion.video
        style={{ y: smoothY, opacity, scale: 1.2 }}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none will-change-transform"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        src={src}
      />

      {/* Dark overlay */}
      <div className={`absolute inset-0 ${overlayClass}`} />

      {/* Content sits on top */}
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}
