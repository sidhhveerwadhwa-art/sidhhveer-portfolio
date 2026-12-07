"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { type PointerEvent, type ReactNode } from "react";

/**
 * A card that tilts in 3D as the pointer moves across it, and settles back
 * to flat when the pointer leaves. Built with CSS 3D transforms driven by
 * Motion springs, so it feels physical rather than linear.
 */
export function TiltCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}): ReactNode {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), {
    stiffness: 200,
    damping: 20,
  });
  const scale = useSpring(1, { stiffness: 200, damping: 20 });

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerEnter() {
    scale.set(1.02);
  }

  function handlePointerLeave() {
    x.set(0);
    y.set(0);
    scale.set(1);
  }

  return (
    <div style={{ perspective: 1200 }} className={className}>
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX,
          rotateY,
          scale,
          transformStyle: "preserve-3d",
        }}
        className="relative h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
