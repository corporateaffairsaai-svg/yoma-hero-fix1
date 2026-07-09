"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const ease: [number, number, number, number] = [0.19, 1, 0.22, 1];

export interface FeatureCardData {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  accentColor: string;
  accentBg: string;
}

interface FeatureCardProps {
  data: FeatureCardData;
  delay?: number;
}

/**
 * FeatureCard — Enterprise card per YOMA brand.
 *
 * Design:
 * - Dark navy surface (no glassmorphism)
 * - 1px white/10 border, brightens to blue on hover
 * - Orange or blue icon (YOMA brand only)
 * - 2px bottom accent line in orange on hover
 * - Clean hover elevation (no neon glow)
 */
export default function FeatureCard({ data, delay = 0 }: FeatureCardProps) {
  const { icon, title, description, href, accentColor, accentBg } = data;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px 0px" }}
      transition={{ duration: 0.55, delay, ease }}
    >
      <motion.div
        whileHover={{ y: -4, transition: { duration: 0.2, ease } }}
        className="group relative h-full"
      >
        <Link
          href={href}
          className={cn(
            "relative flex flex-col h-full",
            "rounded-[var(--radius-xl)]",
            "p-6 lg:p-7",
            "transition-all duration-[var(--duration-slow)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7CF6] focus-visible:ring-offset-2"
          )}
          style={{
            background: "rgba(11,20,32,0.90)",
            border: "1px solid rgba(255,255,255,0.09)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
          }}
          aria-label={`${title} — learn more`}
        >
          {/* Hover border highlight — blue */}
          <div
            className="absolute inset-0 rounded-[var(--radius-xl)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{ border: "1px solid rgba(46,124,246,0.45)" }}
            aria-hidden="true"
          />

          {/* Icon */}
          <div
            className="mb-5 inline-flex items-center justify-center w-11 h-11 rounded-[var(--radius-lg)] transition-transform duration-200 group-hover:scale-105"
            style={{ background: accentBg }}
            aria-hidden="true"
          >
            <span style={{ color: accentColor }}>{icon}</span>
          </div>

          {/* Title */}
          <h3 className="mb-2.5 text-[15px] font-bold text-white leading-snug" style={{ fontFamily: "var(--font-sans)" }}>
            {title}
          </h3>

          {/* Description */}
          <p className="flex-1 text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.48)" }}>
            {description}
          </p>

          {/* CTA */}
          <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold transition-colors duration-150"
               style={{ color: accentColor }}>
            <span>Learn more</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </div>

          {/* Bottom orange accent line on hover */}
          <div
            className="absolute bottom-0 left-0 right-0 h-[2px] rounded-b-[var(--radius-xl)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: "#F7941D" }}
            aria-hidden="true"
          />
        </Link>
      </motion.div>
    </motion.div>
  );
}
