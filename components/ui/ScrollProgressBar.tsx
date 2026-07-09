"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollProgressBarProps {
  className?: string;
}

/**
 * Fixed-position progress indicator at the top of the page.
 * Fills left-to-right as the user scrolls down.
 * Uses Framer Motion's useScroll for performance (no scroll event listener).
 *
 * Mount once in the root layout or Navbar component.
 */
export default function ScrollProgressBar({ className }: ScrollProgressBarProps) {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuenow={undefined} // driven by scaleX, not a discrete value
      style={{ scaleX, transformOrigin: "left center" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-[var(--z-toast)]",
        "h-[3px]",
        "gradient-brand",
        "pointer-events-none",
        className
      )}
    />
  );
}
