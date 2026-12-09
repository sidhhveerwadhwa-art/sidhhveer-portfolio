"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Site-wide background effects layered over the ambient shader:
 * - a dot grid that fades out toward the edges
 * - a soft spotlight that follows the cursor (pointer devices only)
 * - animated film grain
 * - a thin scroll-progress bar at the very top
 * All monochrome so the grey-black theme stays one colour.
 */
export function BackgroundFX(): ReactNode {
  const spotRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.4,
  });

  useEffect(() => {
    const el = spotRef.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let raf = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 3;
    const onMove = (e: PointerEvent): void => {
      x = e.clientX;
      y = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--spot-x", `${x}px`);
        el.style.setProperty("--spot-y", `${y}px`);
        el.style.opacity = "1";
        raf = 0;
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* drifting colour blobs (pulled from the photos: marigold, coral, violet, teal) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <span className="blob blob-a" />
        <span className="blob blob-b" />
        <span className="blob blob-c" />
      </div>

      {/* dot grid */}
      <div aria-hidden="true" className="bg-dot-grid pointer-events-none fixed inset-0 -z-10" />

      {/* cursor spotlight */}
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-700"
        style={{
          background:
            "radial-gradient(520px circle at var(--spot-x, 50%) var(--spot-y, 30%), rgb(255 181 71 / 0.08), transparent 60%)",
        }}
      />

      {/* film grain */}
      <div aria-hidden="true" className="bg-grain pointer-events-none fixed -inset-[50%] z-[60]" />

      {/* scroll progress */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-[10000] h-[3px] origin-left bg-gradient-to-r from-[#8B5CF6] via-[#FF5E5B] to-[#FFB547]"
        style={{ scaleX: progress }}
      />
    </>
  );
}
