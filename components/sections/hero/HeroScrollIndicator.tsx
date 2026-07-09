"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeroScrollIndicatorProps {
  className?: string;
  targetId?: string;
}

/**
 * HeroScrollIndicator
 * Animated scroll cue — decorative, aria-hidden.
 */
export default function HeroScrollIndicator({
  className,
  targetId = "trusted-clients",
}: HeroScrollIndicatorProps) {
  const handleClick = () => {
    const el = document.getElementById(targetId);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      aria-hidden="true"
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 1.5 }}
      className={cn(
        "flex flex-col items-center gap-1",
        "text-[rgba(255,255,255,0.25)] hover:text-[rgba(255,255,255,0.5)]",
        "transition-colors duration-200 cursor-pointer border-0 bg-transparent p-0",
        className
      )}
    >
      <span className="text-[10px] font-medium uppercase tracking-[0.14em]">Scroll</span>
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="w-5 h-5" aria-hidden="true" />
      </motion.div>
    </motion.button>
  );
}
