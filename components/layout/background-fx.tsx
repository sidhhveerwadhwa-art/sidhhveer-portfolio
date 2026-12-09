"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Quiet site-wide background: cursor spotlight, faint dot grid, light film grain,
 * and a thin scroll-progress bar at the very top.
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
    let x = 0;
    let y = 0;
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
      {/* cursor spotlight */}
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-700"
        style={{
          background:
            "radial-gradient(520px circle at var(--spot-x, 50%) var(--spot-y, 30%), rgb(255 255 255 / 0.07), transparent 60%)",
        }}
      />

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
