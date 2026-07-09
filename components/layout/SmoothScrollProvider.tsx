"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

/**
 * Initialises Lenis smooth scrolling for the whole page.
 * Must be mounted inside a Client Component (already in layout.tsx).
 * Automatically respects prefers-reduced-motion.
 */
export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Skip smooth scrolling for users who prefer reduced motion
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return <div className="contents">{children}</div>;
}
