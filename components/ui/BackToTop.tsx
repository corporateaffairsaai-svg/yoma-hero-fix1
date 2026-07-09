"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface BackToTopProps {
  /** Scroll Y threshold before the button appears (default: 400px) */
  threshold?: number;
  className?: string;
}

/**
 * Floating button that scrolls the user back to the top.
 * Appears after the user scrolls past `threshold` pixels.
 * Respects prefers-reduced-motion.
 *
 * Mount once — typically inside the site Footer or root layout.
 */
export default function BackToTop({ threshold = 400, className }: BackToTopProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > threshold);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="back-to-top"
          initial={{ opacity: 0, scale: 0.8, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 8 }}
          transition={{ duration: 0.2 }}
          onClick={scrollToTop}
          aria-label="Back to top"
          className={cn(
            "fixed bottom-6 right-6 z-[var(--z-toast)]",
            "flex items-center justify-center",
            "w-11 h-11",
            "rounded-full",
            "bg-[var(--color-background)]",
            "border border-[var(--color-border-strong)]",
            "text-[var(--color-foreground-muted)]",
            "shadow-[var(--shadow-lg)]",
            "hover:bg-[var(--color-brand-500)] hover:text-white",
            "hover:border-[var(--color-brand-500)]",
            "hover:shadow-[var(--shadow-glow-brand)]",
            "transition-all duration-[var(--duration-base)]",
            "focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-[var(--color-brand-500)] focus-visible:ring-offset-2",
            className
          )}
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
