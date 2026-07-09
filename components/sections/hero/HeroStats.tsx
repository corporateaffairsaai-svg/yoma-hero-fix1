"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const ease: [number, number, number, number] = [0.19, 1, 0.22, 1];

const STATS = [
  { value: "500+",  label: "Enterprise Clients",    sub: "Across 12 industries"    },
  { value: "2M+",   label: "Successful Placements", sub: "Since inception"          },
  { value: "98.2%", label: "Payroll Accuracy",      sub: "Industry-leading SLA"    },
  { value: "150+",  label: "Cities Covered",        sub: "Pan-India network"        },
];

export default function HeroStats({ className }: { className?: string }) {
  return (
    <div
      role="list"
      aria-label="YOMA key statistics"
      className={cn("grid grid-cols-2 sm:grid-cols-4 divide-x", className)}
      style={{ borderTop: "1px solid rgba(255,255,255,0.08)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}
    >
      {STATS.map((stat, i) => (
        <motion.div
          key={stat.label}
          role="listitem"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 + i * 0.1, ease }}
          className="flex flex-col px-5 py-5"
          style={{ borderRight: i < 3 ? "1px solid rgba(255,255,255,0.08)" : "none" }}
        >
          <span
            className="text-2xl md:text-3xl font-bold tracking-tight leading-none"
            style={{ color: "#2E7CF6", fontFamily: "var(--font-sans)" }}
            aria-label={`${stat.value} — ${stat.label}`}
          >
            {stat.value}
          </span>
          <span className="mt-1.5 text-sm font-semibold text-white/80" style={{ fontFamily: "var(--font-sans)" }}>
            {stat.label}
          </span>
          <span className="mt-0.5 text-xs text-white/35">{stat.sub}</span>
        </motion.div>
      ))}
    </div>
  );
}
