"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const easeExpo: [number, number, number, number] = [0.19, 1, 0.22, 1];

export interface SolutionCardData {
  icon: React.ReactNode;
  title: string;
  description: string;
  /** Short benefit highlighted in a badge */
  badge: string;
  href: string;
  accentColor: string;
  accentBg: string;
}

interface SolutionCardProps {
  data: SolutionCardData;
  delay?: number;
}

/**
 * SolutionCard
 * Premium solution card — same visual language as FeatureCard:
 * - Gradient border pseudo-layer
 * - Glassmorphic dark surface
 * - Accent icon with glow
 * - Key-benefit badge
 * - Hover lift + border intensification
 * - Sliding CTA arrow
 */
export default function SolutionCard({ data, delay = 0 }: SolutionCardProps) {
  const { icon, title, description, badge, href, accentColor, accentBg } = data;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px 0px" }}
      transition={{ duration: 0.6, delay, ease: easeExpo }}
    >
      <motion.div
        whileHover={{ y: -5, transition: { duration: 0.25, ease: easeExpo } }}
        className="group relative h-full"
      >
        {/* Gradient border layer */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[20px] p-px opacity-50 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `linear-gradient(135deg, ${accentColor}55 0%, rgba(255,255,255,0.05) 50%, ${accentColor}25 100%)`,
          }}
        />

        {/* Card surface */}
        <Link
          href={href}
          className={cn(
            "relative flex flex-col h-full",
            "rounded-[19px]",
            "bg-[rgba(10,13,30,0.90)] backdrop-blur-sm",
            "p-6 lg:p-7",
            "focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-[var(--color-brand-400)] focus-visible:ring-offset-2",
            "focus-visible:ring-offset-[var(--color-surface-950)]"
          )}
          aria-label={`${title} — learn more`}
        >
          {/* Icon row */}
          <div className="flex items-start justify-between mb-5">
            <motion.div
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.2 }}
              className="relative flex items-center justify-center w-12 h-12 rounded-[14px]"
              style={{ background: accentBg }}
              aria-hidden="true"
            >
              {/* Glow ring */}
              <span
                className="absolute inset-0 rounded-[14px] blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-300"
                style={{ background: accentBg }}
                aria-hidden="true"
              />
              <span className="relative z-10" style={{ color: accentColor }}>
                {icon}
              </span>
            </motion.div>

            {/* Key benefit badge */}
            <span
              className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wide uppercase"
              style={{
                color: accentColor,
                background: accentBg,
                border: `1px solid ${accentColor}35`,
              }}
            >
              {badge}
            </span>
          </div>

          {/* Title */}
          <h3 className="mb-2.5 text-base font-bold text-white leading-snug font-sans">
            {title}
          </h3>

          {/* Description */}
          <p className="flex-1 text-sm text-[rgba(255,255,255,0.45)] leading-relaxed">
            {description}
          </p>

          {/* CTA */}
          <div
            className="mt-5 flex items-center gap-1.5 text-sm font-semibold"
            style={{ color: accentColor }}
          >
            <span>Learn more</span>
            <motion.span
              className="inline-flex"
              initial={{ x: 0 }}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </motion.span>
          </div>

          {/* Bottom accent line on hover */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: `linear-gradient(to right, transparent, ${accentColor}70, transparent)`,
            }}
          />
        </Link>
      </motion.div>
    </motion.div>
  );
}
