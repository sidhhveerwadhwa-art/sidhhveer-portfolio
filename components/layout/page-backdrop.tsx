"use client";

import { useEffect, useState, type ReactNode } from "react";

import { ShaderFlow } from "../shaders/shader-flow";

/**
 * The WebGL ambient background is desktop-only. Mobile browsers resize
 * their viewport (and repaint fixed layers) whenever the address bar
 * shows/hides, which made a `position: fixed` WebGL canvas visibly
 * flash/flicker on phones. Skipping it below the md breakpoint fixes
 * that and is also lighter on battery/GPU for mobile visitors.
 */
function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    setIsDesktop(mq.matches);
    const onChange = (e: MediaQueryListEvent): void => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return isDesktop;
}

export function PageBackdrop(): ReactNode {
  const isDesktop = useIsDesktop();
  if (!isDesktop) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-55">
        <ShaderFlow
          brightness={3}
          iterations={16}
          scale={5}
          flowSpeed={[0.14, 0.24]}
          fadeRx={2.2}
          fadeRy={1.4}
          colorLowA={[0.13, 0.13, 0.14]}
          colorHighA={[0.46, 0.46, 0.48]}
        />
      </div>
    </div>
  );
}
