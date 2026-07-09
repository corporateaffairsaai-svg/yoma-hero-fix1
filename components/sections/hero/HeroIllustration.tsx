"use client";

import { motion } from "framer-motion";
import { Users, CheckCircle2, Building2, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const ease: [number, number, number, number] = [0.19, 1, 0.22, 1];

// ─── Floating card ────────────────────────────────────────────────────────────
interface FloatCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  amplitude?: number;
  duration?: number;
  floatDelay?: number;
}

function FloatCard({ children, className, delay = 0, amplitude = 5, duration = 4.5, floatDelay = 0 }: FloatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay, ease }}
      className={cn("absolute", className)}
    >
      <motion.div
        animate={{ y: [0, -amplitude, 0] }}
        transition={{ duration, repeat: Infinity, ease: "easeInOut", delay: floatDelay }}
        className={cn(
          "flex items-center gap-3 px-4 py-3",
          "rounded-[var(--radius-xl)] border",
          "shadow-[var(--shadow-lg)]"
        )}
        style={{
          background: "rgba(11,23,38,0.92)",
          borderColor: "rgba(46,124,246,0.30)",
          backdropFilter: "blur(12px)",
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

interface HeroIllustrationProps {
  className?: string;
}

/**
 * HeroIllustration
 * Enterprise platform dashboard — YOMA blue + orange accents only.
 * Clean, corporate. No cyan/green/purple.
 */
export default function HeroIllustration({ className }: HeroIllustrationProps) {
  return (
    <div
      className={cn("relative w-full h-full", className)}
      role="img"
      aria-label="YOMA platform dashboard showing workforce metrics"
    >
      {/* ── Central dashboard panel ───────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease }}
        aria-hidden="true"
        className="absolute top-8 left-8 right-0 rounded-[var(--radius-xl)] overflow-hidden shadow-[var(--shadow-2xl)]"
        style={{
          background: "rgba(11,20,32,0.94)",
          border: "1px solid rgba(46,124,246,0.22)",
          backdropFilter: "blur(16px)",
        }}
      >
        {/* Window bar */}
        <div
          className="flex items-center justify-between px-5 py-3"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)" }}
        >
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#ff5f57" }} />
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#febc2e" }} />
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#28c840" }} />
          </div>
          <span className="text-[10px] text-white/30 font-mono">YOMA Platform</span>
          <div className="flex items-center gap-1 text-[10px]" style={{ color: "#F7941D" }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#F7941D" }} aria-hidden="true" />
            Live
          </div>
        </div>

        <div className="p-4 space-y-3.5">
          {/* Header */}
          <div>
            <p className="text-[10px] text-white/35 uppercase tracking-widest font-medium">Q2 2025 — Workforce Overview</p>
            <p className="text-base font-bold text-white mt-0.5" style={{ fontFamily: "var(--font-sans)" }}>Dashboard</p>
          </div>

          {/* 3-col KPIs */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Placements",    value: "2,847", color: "#2E7CF6" },
              { label: "Accuracy",      value: "98.2%", color: "#F7941D" },
              { label: "SLA Met",       value: "99.4%", color: "#2E7CF6" },
            ].map(s => (
              <div
                key={s.label}
                className="rounded-lg p-2.5"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <p className="text-base font-bold leading-none" style={{ color: s.color, fontFamily: "var(--font-sans)" }}>{s.value}</p>
                <p className="text-[9px] text-white/35 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Bar chart */}
          <div>
            <p className="text-[10px] text-white/35 mb-1.5">Monthly Hires</p>
            <div className="flex items-end gap-1 h-9">
              {[40,52,44,68,60,76,70,85,74,90,82,100].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.04, ease }}
                  style={{
                    height: `${h}%`,
                    flex: 1,
                    originY: 1,
                    borderRadius: "2px",
                    background: i === 11 ? "#2E7CF6" : "rgba(46,124,246,0.28)",
                  }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-1">
              <p className="text-[9px] text-white/25">Jan</p>
              <p className="text-[10px]" style={{ color: "#F7941D" }}>↑23% this month</p>
            </div>
          </div>

          {/* Activity */}
          <div className="space-y-1.5">
            {[
              { text: "47 candidates matched via AI",  time: "2m ago" },
              { text: "Payroll processed — ₹4.2 Cr",  time: "1h ago" },
              { text: "Compliance: PF filing submitted", time: "3h ago" },
            ].map(item => (
              <div key={item.text} className="flex items-center justify-between">
                <span className="text-[10px] text-white/50 truncate">{item.text}</span>
                <span className="text-[9px] text-white/25 shrink-0 ml-2">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ── Floating metric cards ─────────────────────────────── */}
      <FloatCard delay={0.5} amplitude={6} duration={4.2} floatDelay={0} className="-left-6 top-6">
        <span
          className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0"
          style={{ background: "rgba(46,124,246,0.18)" }}
          aria-hidden="true"
        >
          <Users className="w-4 h-4" style={{ color: "#2E7CF6" }} />
        </span>
        <div>
          <p className="text-sm font-bold text-white leading-none" style={{ fontFamily: "var(--font-sans)" }}>847</p>
          <p className="text-[10px] text-white/45 mt-0.5">Hires this month</p>
        </div>
      </FloatCard>

      <FloatCard delay={0.65} amplitude={5} duration={5} floatDelay={1.2} className="-left-4 bottom-20"
        // Accent card — YOMA orange
      >
        <span
          className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0"
          style={{ background: "rgba(247,148,29,0.18)" }}
          aria-hidden="true"
        >
          <CheckCircle2 className="w-4 h-4" style={{ color: "#F7941D" }} />
        </span>
        <div>
          <p className="text-sm font-bold text-white leading-none" style={{ fontFamily: "var(--font-sans)" }}>98.2%</p>
          <p className="text-[10px] text-white/45 mt-0.5">Payroll accuracy</p>
        </div>
      </FloatCard>

      <FloatCard delay={0.75} amplitude={7} duration={3.8} floatDelay={0.6} className="-right-4 top-12">
        <span
          className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0"
          style={{ background: "rgba(46,124,246,0.18)" }}
          aria-hidden="true"
        >
          <Building2 className="w-4 h-4" style={{ color: "#2E7CF6" }} />
        </span>
        <div>
          <p className="text-sm font-bold text-white leading-none" style={{ fontFamily: "var(--font-sans)" }}>500+</p>
          <p className="text-[10px] text-white/45 mt-0.5">Enterprise clients</p>
        </div>
      </FloatCard>

      <FloatCard delay={0.85} amplitude={6} duration={4.6} floatDelay={1.8} className="-right-2 bottom-8">
        <span
          className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0"
          style={{ background: "rgba(247,148,29,0.18)" }}
          aria-hidden="true"
        >
          <TrendingUp className="w-4 h-4" style={{ color: "#F7941D" }} />
        </span>
        <div>
          <p className="text-sm font-bold text-white leading-none" style={{ fontFamily: "var(--font-sans)" }}>150+</p>
          <p className="text-[10px] text-white/45 mt-0.5">Cities covered</p>
        </div>
      </FloatCard>
    </div>
  );
}
