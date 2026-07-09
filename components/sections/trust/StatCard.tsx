"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

const ease: [number, number, number, number] = [0.19, 1, 0.22, 1];

export interface StatCardData {
  numericValue: number | null;
  suffix: string;
  prefix?: string;
  label: string;
  sub?: string;
  icon: React.ReactNode;
  accentColor: string;
  accentBg: string;
}

interface StatCardProps {
  data: StatCardData;
  delay?: number;
}

/**
 * StatCard — YOMA corporate enterprise card.
 * - Dark navy surface, 1px white border
 * - Blue/orange icon per brand
 * - Animated counter
 * - Orange bottom accent line on hover
 * - Clean elevation shadow (no neon glow)
 */
export default function StatCard({ data, delay = 0 }: StatCardProps) {
  const { numericValue, suffix, prefix = "", label, sub, icon, accentColor, accentBg } = data;

  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px 0px" });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current || numericValue === null) return;
    hasAnimated.current = true;
    const steps = 55;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setDisplayValue(Math.round((1 - Math.pow(1 - step / steps, 3)) * numericValue));
      if (step >= steps) { setDisplayValue(numericValue); clearInterval(timer); }
    }, 1800 / steps);
    return () => clearInterval(timer);
  }, [isInView, numericValue]);

  const isDecimalPercent = suffix === "%" && numericValue !== null && numericValue > 100;
  const formattedValue = numericValue === null
    ? suffix
    : isDecimalPercent
    ? `${prefix}${(displayValue / 10).toFixed(1)}${suffix}`
    : `${prefix}${displayValue.toLocaleString("en-IN")}${suffix}`;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px 0px" }}
      transition={{ duration: 0.55, delay, ease }}
    >
      <motion.div
        whileHover={{ y: -3, transition: { duration: 0.2, ease } }}
        className="group relative h-full"
      >
        <div
          className={cn("relative flex flex-col h-full rounded-[var(--radius-xl)] p-6 transition-all duration-[var(--duration-slow)]")}
          style={{
            background: "rgba(11,20,32,0.90)",
            border: "1px solid rgba(255,255,255,0.09)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
          }}
        >
          {/* Hover border */}
          <div className="absolute inset-0 rounded-[var(--radius-xl)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
               style={{ border: "1px solid rgba(46,124,246,0.40)" }} aria-hidden="true" />

          {/* Icon row */}
          <div className="flex items-center justify-between mb-4">
            <div
              className="flex items-center justify-center w-10 h-10 rounded-[var(--radius-lg)] transition-transform duration-200 group-hover:scale-105"
              style={{ background: accentBg }}
              aria-hidden="true"
            >
              <span style={{ color: accentColor }}>{icon}</span>
            </div>
          </div>

          {/* Value */}
          <div
            className="text-3xl xl:text-4xl font-bold tracking-tight leading-none mb-2"
            style={{ color: accentColor, fontFamily: "var(--font-sans)" }}
            aria-label={`${formattedValue} — ${label}`}
          >
            {formattedValue}
          </div>

          <p className="text-sm font-semibold text-white/85 leading-snug" style={{ fontFamily: "var(--font-sans)" }}>
            {label}
          </p>
          {sub && <p className="mt-0.5 text-xs text-white/35">{sub}</p>}

          {/* Orange accent bottom line */}
          <div
            className="absolute bottom-0 left-0 right-0 h-[2px] rounded-b-[var(--radius-xl)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: "#F7941D" }}
            aria-hidden="true"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
