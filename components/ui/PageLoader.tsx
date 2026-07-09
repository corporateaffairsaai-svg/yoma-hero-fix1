"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface PageLoaderProps {
  /** Duration in ms before the loader auto-dismisses */
  duration?: number;
}

/**
 * Full-screen page loader shown during initial app hydration.
 * Mounts on first render and fades out after `duration` ms.
 * Uses AnimatePresence for a clean exit animation.
 *
 * Usage: mount once inside the root layout or a page's top-level component.
 */
export default function PageLoader({ duration = 1800 }: PageLoaderProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className={cn(
            "fixed inset-0 z-[9999]",
            "flex flex-col items-center justify-center gap-6",
            "bg-[var(--color-background)]"
          )}
          aria-live="polite"
          aria-label="Loading YOMA Business Solutions"
          role="status"
        >
          {/* Brand wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex items-center gap-2"
          >
            {/* Animated logo mark */}
            <div className="relative w-10 h-10">
              <motion.div
                className="absolute inset-0 rounded-[var(--radius-lg)] gradient-brand"
                animate={{ rotate: [0, 180, 360] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                aria-hidden="true"
              />
              <div className="absolute inset-[3px] rounded-[var(--radius-md)] bg-[var(--color-background)] flex items-center justify-center">
                <span className="text-sm font-bold font-[var(--font-sans)] gradient-brand-text">
                  Y
                </span>
              </div>
            </div>
            <span className="text-xl font-bold font-[var(--font-sans)] text-[var(--color-foreground)]">
              YOMA
            </span>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            className="w-32 h-0.5 bg-[var(--color-border)] rounded-full overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            aria-hidden="true"
          >
            <motion.div
              className="h-full gradient-brand rounded-full"
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1], delay: 0.3 }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
