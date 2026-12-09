"use client";

import { motion, useScroll, useSpring } from "motion/react";
import type { ReactNode } from "react";

/**
 * Site-wide background effects layered over the ambient shader:
 * - a dot grid that fades out toward the edges
 * - a soft spotlight that follows the cursor (pointer devices only)
 * - animated film grain
 * - a thin scroll-progress bar at the very top
 * All monochrome so the grey-black theme stays one colour.
 */
export function BackgroundFX(): ReactNode {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.4,
  });

  return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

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
