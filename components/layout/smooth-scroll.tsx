"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { features } from "@/lib/config";

/** True once the visitor has moved between pages inside the site. */
export const navState = { inApp: false };

const LENIS_OPTIONS = {
  duration: 1.6,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: "vertical" as const,
  gestureOrientation: "vertical" as const,
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 2,
};

export function SmoothScroll({
  children,
}: {
  children: ReactNode;
}): ReactNode {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  // Remember where each page was scrolled to, so Back returns to that spot
  // instead of jumping to the top. New (forward) navigations still start at 0.
  const isPopRef = useRef(false);
  const pathRef = useRef(pathname);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const onPop = (): void => {
      isPopRef.current = true;
    };
    const onScroll = (): void => {
      try {
        sessionStorage.setItem(`scroll:${pathRef.current}`, String(window.scrollY));
      } catch {
        /* storage unavailable */
      }
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const firstRef = useRef(true);

  useEffect(() => {
    if (firstRef.current) firstRef.current = false;
    else navState.inApp = true;
    pathRef.current = pathname;
    let target = 0;
    if (isPopRef.current) {
      isPopRef.current = false;
      try {
        target = Number(sessionStorage.getItem(`scroll:${pathname}`) ?? 0) || 0;
      } catch {
        target = 0;
      }
    }
    const go = (): void => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { immediate: true, force: true });
      } else {
        window.scrollTo(0, target);
      }
    };
    go();
    // content (images, lists) can still be laying out — settle once more
    const t1 = window.setTimeout(go, 60);
    const t2 = window.setTimeout(go, 250);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [pathname]);

  useEffect(() => {
    if (!features.smoothScroll) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis(LENIS_OPTIONS);
    lenisRef.current = lenis;

    function raf(time: number): void {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const rafId = requestAnimationFrame(raf);

    function handleAnchorClick(e: MouseEvent): void {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const element = document.querySelector(href);
      if (!element) return;

      e.preventDefault();
      lenis.scrollTo(element as HTMLElement, { offset: -100 });
    }

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <>{children}</>;
}
