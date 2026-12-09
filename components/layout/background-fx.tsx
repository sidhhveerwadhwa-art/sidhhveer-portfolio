"use client";

import { motion, useScroll, useSpring } from "motion/react";
import type { ReactNode } from "react";

/**
 * Quiet site-wide background: a faint dot grid, light film grain,
 * and a thin scroll-progress bar at the very top.
 */
export function BackgroundFX(): ReactNode {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.4,
  });

  return (
    <>
      {/* dot grid */}
      <div aria-hidden="true" className="bg-dot-grid pointer-events-none fixed inset-0 -z-10" />

      {/* film grain */}
      <div aria-hidden="true" className="bg-grain pointer-events-none fixed -inset-[50%] z-[60]" />

      {/* scroll progress */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-[10000] h-[3px] origin-left bg-[#F5A524]"
        style={{ scaleX: progress }}
      />
    </>
  );
}
