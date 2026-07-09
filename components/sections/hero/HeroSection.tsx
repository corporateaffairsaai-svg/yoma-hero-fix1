"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, CheckCircle2, Users, Building2 } from "lucide-react";

const ease: [number, number, number, number] = [0.19, 1, 0.22, 1];

// ── LOCKED client logos — untouched ──────────────────────────────────────────
const CLIENT_LOGOS = ["Paytm", "L'Oreal", "Blinkit", "Dabur", "Marico", "Britannia", "Myntra", "Zomato"];

// ── Live status dot ───────────────────────────────────────────────────────────
function LiveDot({ color = "#F7941D" }: { color?: string }) {
  return (
    <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-50" style={{ background: color }} />
      <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: color }} />
    </span>
  );
}

// ── Float card ────────────────────────────────────────────────────────────────
// Each card sits in a FIXED grid row inside the left sidebar column
// so they can never overlap each other or the dashboard.
// The `floatAmplitude` animation is purely vertical (±px) — no horizontal shift.
function FloatCard({
  children,
  delay = 0,
  amplitude = 4,
  duration = 4.6,
  floatDelay = 0,
  zIndex = 20,
}: {
  children: React.ReactNode;
  delay?: number;
  amplitude?: number;
  duration?: number;
  floatDelay?: number;
  zIndex?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.55, delay, ease }}
      style={{ zIndex }}
    >
      <motion.div
        animate={{ y: [0, -amplitude, 0] }}
        transition={{ duration, repeat: Infinity, ease: "easeInOut", delay: floatDelay }}
        className="rounded-2xl border border-white/10"
        style={{
          background: "rgba(15,28,51,0.92)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.45), 0 0 0 1px rgba(46,124,246,0.10)",
          padding: "12px 14px",
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

// ── Micro sparkline (decorative) ──────────────────────────────────────────────
function Sparkline({ color = "#2E7CF6" }: { color?: string }) {
  const pts = [3,7,5,9,6,10,8,12,9,14,11,16];
  const w = 60, h = 20;
  const max = Math.max(...pts);
  const coords = pts.map((v, i) =>
    `${(i / (pts.length - 1)) * w},${h - (v / max) * h}`
  ).join(" ");
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none" aria-hidden="true">
      <polyline points={coords} stroke={color} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" fill="none" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative w-full overflow-hidden flex flex-col"
      style={{
  minHeight: "100vh",
  height: "100vh",
}}
    >
      {/* ══════════════════════════════════════════════════════════════
          BACKGROUND LAYER STACK — bottom to top
          1. Deep navy base
          2. Workforce photo  ← opacity 0.38, brightness/contrast/saturate
          3. Left-side darkener (protects text readability)
          4. Subtle blue brand tint (left → transparent)
          5. Edge vignette only — NO centre blur
          6. Bottom section fade
      ══════════════════════════════════════════════════════════════ */}

      {/* Layer 1 — base navy */}
      <div
        className="absolute inset-0"
        style={{ background: "#071426" }}
        aria-hidden="true"
      />

      {/* Layer 2 — workforce photo: 38% opacity, boosted brightness/contrast/saturation */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1920&q=85&auto=format&fit=crop"
          alt=""
          className="w-full h-full object-cover object-center"
          style={{
            opacity: 0.78,
            filter: "brightness(1.32) contrast(1.22) saturate(1.18)",
            // NO blur — faces must be immediately recognisable
          }}
          loading="eager"
          aria-hidden="true"
        />
      </div>

      {/* Layer 3 — left-side text-protection darkener (text area ~45% of width) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(7,20,38,0.45) 0%, rgba(7,20,38,0.25) 35%, rgba(7,20,38,0.10) 60%, rgba(7,20,38,0.05) 75%, transparent 80%)",
        }}
        aria-hidden="true"
      />

      {/* Layer 4 — subtle YOMA brand blue tint (left edge only) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(46,124,246,0.13) 0%, rgba(46,124,246,0.04) 38%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      {/* Layer 5 — edge-only vignette (corners/edges darker, centre stays bright) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 80% at 62% 50%, transparent 40%, rgba(7,20,38,0.40) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Layer 6 — bottom section-transition fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-28"
        style={{ background: "linear-gradient(to top, #071426 0%, transparent 100%)" }}
        aria-hidden="true"
      />

      {/* Dot-grid texture (very subtle) */}
      <div
        className="absolute inset-0 opacity-[0.028]"
        style={{
          backgroundImage: "radial-gradient(circle, #2E7CF6 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
        aria-hidden="true"
      />

      {/* ══════════════════════════════════════════════════════════════
          MAIN CONTENT — two-column, fills the 100dvh flex container
          Left 45% : headline + copy + CTAs
          Right 55% : dashboard + 3 stacked float cards (no overlap)
      ══════════════════════════════════════════════════════════════ */}
      <div
        className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center"
        style={{ paddingTop: "72px", paddingBottom: "40px" }}
      >
        {/* Two-column grid
            Left:  min-content text column
            Right: [float-cards sidebar] [dashboard]
        */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(420px,1fr)_650px]
xl:grid-cols-[minmax(480px,1fr)_760px] gap-6 xl:gap-10 items-center w-full">

          {/* ── LEFT: locked copy ───────────────────────────── */}
          <div className="flex flex-col gap-5 max-w-[500px]">

            {/* Eyebrow badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(46,124,246,0.38)] bg-[rgba(46,124,246,0.09)]">
                <LiveDot />
                {/* LOCKED EYEBROW TEXT */}
                <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#93c5fd]">
                  Tech-Enabled Staffing for Modern Enterprises
                </span>
              </span>
            </motion.div>

            {/* LOCKED H1 */}
            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease }}
              className="text-white font-bold leading-[0.95] tracking-[-0.03em]"
              style={{ fontSize: "clamp(2rem, 3vw, 3.1rem)", fontFamily: "var(--font-sans)" }}
            >
              India&apos;s Tech-Enabled{" "}
              <span
                style={{
                  background: "linear-gradient(130deg, #60a5fa 0%, #2E7CF6 50%, #F7941D 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Staffing Services
              </span>
              {" "}for the Modern Enterprise
            </motion.h1>

            {/* LOCKED SUBTITLE */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease }}
              className="text-[rgba(255,255,255,0.62)] leading-relaxed max-w-[520px]"
              style={{ fontSize: "clamp(0.97rem, 1.4vw, 1.08rem)", fontFamily: "var(--font-body)" }}
            >
              While traditional staffing firms are still catching up, YOMA has already onboarded your talent. 72-hour onboarding, pan-India reach, and end-to-end compliance management built on technology that actually works.
            </motion.p>

            {/* LOCKED CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.30, ease }}
              className="flex flex-wrap items-center gap-3"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 h-12 px-7 rounded-xl font-bold text-[14px] text-white transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_28px_rgba(46,124,246,0.42)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7CF6]"
                style={{ background: "linear-gradient(135deg, #2E7CF6 0%, #2066d4 100%)" }}
              >
                Get in Touch
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>

              <Link
                href="#brand-film"
                className="group inline-flex items-center gap-2.5 h-12 px-6 rounded-xl font-semibold text-[14px] text-white/72 border border-white/14 hover:border-[rgba(46,124,246,0.40)] hover:text-white hover:bg-[rgba(46,124,246,0.07)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7CF6]"
              >
                <span
                  className="flex items-center justify-center w-7 h-7 rounded-full shrink-0"
                  style={{ background: "rgba(46,124,246,0.16)", border: "1px solid rgba(46,124,246,0.28)" }}
                  aria-hidden="true"
                >
                  <svg className="w-3 h-3 fill-white ml-0.5" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                </span>
                See How It Works
              </Link>
            </motion.div>

            {/* Trust micro-copy */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.38 }}
              className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-white/38"
            >
              {["72-hour onboarding", "Pan-India reach", "End-to-end compliance"].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-[#2E7CF6] shrink-0" aria-hidden="true" />
                  {t}
                </span>
              ))}
            </motion.div>

            {/* LOCKED CLIENT LOGOS */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.45 }}
              className="pt-4"
              style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
            >
              <p className="text-[10px] text-white/25 uppercase tracking-[0.16em] mb-2.5 font-medium">
                Trusted by India&apos;s leading enterprises
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
                {CLIENT_LOGOS.map((name) => (
                  <span
                    key={name}
                    className="text-[12px] font-bold text-white/22 hover:text-white/52 transition-colors duration-200 cursor-default select-none"
                    style={{ fontFamily: "var(--font-sans)", letterSpacing: "-0.01em" }}
                  >
                    {name}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT: float-cards column + dashboard ────────── */}
          <div
  className="hidden lg:grid"
  style={{
    gridTemplateColumns: "180px 470px",
    gap: "20px",
    alignItems: "center",
    justifyContent: "center",
    height: "460px",
  }}
>
          
            {/* ── FLOAT CARDS COLUMN — stacked vertically, no overlap ── */}
            {/* Each card is in its own grid row via flex column + gap.
                They NEVER use absolute positioning relative to each other,
                so overlap is structurally impossible. */}
            <div
              className="flex flex-col justify-between h-full"
              style={{
    gap: "12px",
    width: "180px",
    height: "460px",
}}
            >
              {/* CARD 1 — Associates (top) */}
              <FloatCard delay={0.50} amplitude={4} duration={4.6} floatDelay={0} zIndex={23}>
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="flex items-center justify-center w-7 h-7 rounded-lg shrink-0"
                    style={{ background: "rgba(46,124,246,0.18)" }}
                    aria-hidden="true"
                  >
                    <Users className="w-3.5 h-3.5" style={{ color: "#2E7CF6" }} />
                  </span>
                  <p className="text-[10px] font-bold text-white/45 uppercase tracking-wider">Associates</p>
                </div>
                <p
                  className="text-[22px] font-bold leading-none text-white mb-1"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  40,000+
                </p>
                <p className="text-[10px] font-semibold mb-2" style={{ color: "#2E7CF6" }}>
                  Pre-screened profiles
                </p>
                <Sparkline color="#2E7CF6" />
              </FloatCard>

              {/* CARD 2 — Live Hiring (middle) */}
              <FloatCard delay={0.65} amplitude={5} duration={5.0} floatDelay={1.2} zIndex={22}>
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="flex items-center justify-center w-7 h-7 rounded-lg shrink-0"
                    style={{ background: "rgba(40,167,69,0.18)" }}
                    aria-hidden="true"
                  >
                    <LiveDot color="#28a745" />
                  </span>
                  <p className="text-[10px] font-bold text-white/45 uppercase tracking-wider">Live Hiring</p>
                </div>
                <p className="text-[11px] font-bold mb-2.5" style={{ color: "#28a745" }}>Active ●</p>
                <div className="space-y-1.5">
                  {[
                    { role: "IT Staffing",        c: "#2E7CF6" },
                    { role: "Industrial Staffing", c: "#F7941D" },
                    { role: "Gig Workforce",       c: "#28a745" },
                  ].map((r) => (
                    <div key={r.role} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: r.c }} aria-hidden="true" />
                      <span className="text-[11px] text-white/62 truncate">{r.role}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-2.5">
                  <Sparkline color="#28a745" />
                </div>
              </FloatCard>

              {/* CARD 3 — Enterprise Clients (bottom) */}
              <FloatCard delay={0.80} amplitude={4} duration={4.2} floatDelay={0.7} zIndex={21}>
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="flex items-center justify-center w-7 h-7 rounded-lg shrink-0"
                    style={{ background: "rgba(247,148,29,0.18)" }}
                    aria-hidden="true"
                  >
                    <Building2 className="w-3.5 h-3.5" style={{ color: "#F7941D" }} />
                  </span>
                  <p className="text-[10px] font-bold text-white/45 uppercase tracking-wider">Enterprise Clients</p>
                </div>
                <p
                  className="text-[24px] font-bold leading-none text-white mb-1"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  160+
                </p>
                <p className="text-[10px] text-white/38 mb-2">330+ deployment locations</p>
                <Sparkline color="#F7941D" />
              </FloatCard>
            </div>

            {/* ── DASHBOARD MOCKUP — primary visual, right sub-column ── */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.70, delay: 0.32, ease }}
              className="h-full rounded-2xl overflow-hidden"
              style={{
                background: "#0F1C33",
                border: "1px solid rgba(46,124,246,0.22)",
                boxShadow: "0 24px 64px rgba(0,0,0,0.55), 0 0 0 1px rgba(46,124,246,0.07)",
                minWidth: "470px", // allow flex shrink inside grid
              }}
            >
              {/* Window chrome */}
              <div
                className="flex items-center justify-between px-4 py-2.5 shrink-0"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)" }}
              >
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#ff5f57" }} />
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#febc2e" }} />
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#28c840" }} />
                </div>
                <span className="text-[10px] text-white/28 font-mono" aria-hidden="true">YOMA · Operations Dashboard</span>
                <div className="flex items-center gap-1.5">
                  <LiveDot color="#28a745" />
                  <span className="text-[10px] font-semibold" style={{ color: "#28a745" }}>Live</span>
                </div>
              </div>

              <div className="p-4 space-y-3 overflow-hidden">
                {/* KPI grid */}
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { v: "40,000+", l: "Pre-Screened Profiles", c: "#2E7CF6" },
                    { v: "6,000+",  l: "Offers Made Annually",  c: "#F7941D" },
                    { v: "330+",    l: "Deployment Locations",   c: "#2E7CF6" },
                  ].map((m) => (
                    <div
                      key={m.l}
                      className="rounded-xl p-2"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
                    >
                      <p className="text-[13px] font-bold leading-none" style={{ color: m.c, fontFamily: "var(--font-sans)" }}>{m.v}</p>
                      <p className="text-[9px] text-white/35 mt-0.5 leading-tight">{m.l}</p>
                    </div>
                  ))}
                </div>

                {/* Onboarding trend bar chart */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-[9px] text-white/28 font-medium uppercase tracking-wider">Onboarding Trend</p>
                    <p className="text-[9px] text-[#2E7CF6] font-semibold">↑ 12% this month</p>
                  </div>
                  <div className="flex items-end gap-0.5 h-[48px]" aria-hidden="true">
                    {[38,52,44,68,60,76,70,85,76,92,84,100].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.32, delay: 0.52 + i * 0.03, ease }}
                        style={{
                          height: `${h}%`,
                          flex: 1,
                          originY: 1,
                          borderRadius: "2px 2px 0 0",
                          background:
                            i === 11 ? "#2E7CF6"
                            : i >= 8 ? "rgba(46,124,246,0.50)"
                            : "rgba(46,124,246,0.22)",
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Live activity feed */}
                <div className="space-y-1.5" aria-label="Live activity">
                  {[
                    { text: "IT Specialist placed — Mumbai",       time: "14m ago" },
                    { text: "BGV completed — Kanpur warehouse",    time: "28m ago" },
                    { text: "Payroll processed — 500 associates",  time: "1h ago"  },
                  ].map((item) => (
                    <div key={item.text} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-[#2E7CF6]" aria-hidden="true" />
                      <span className="flex-1 text-[10px] text-white/48 truncate">{item.text}</span>
                      <span className="text-[9px] text-white/22 shrink-0">{item.time}</span>
                    </div>
                  ))}
                </div>

                {/* SLA progress */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-[9px] text-white/28 uppercase tracking-wider font-medium">72-hr Onboarding SLA</p>
                    <p className="text-[9px] font-bold text-[#28a745]">98.4% met</p>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.07)" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "98.4%" }}
                      transition={{ duration: 1.1, delay: 0.75, ease }}
                      className="h-full rounded-full"
                      style={{ background: "linear-gradient(to right, #2E7CF6, #28a745)" }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── LOCKED STATS STRIP — bottom of 100dvh ─────────── */}
      <div className="relative z-10 w-full" style={{ flexShrink: 0 }}>
        
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-5">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.60, ease }}
            className="grid grid-cols-2 md:grid-cols-5 pt-4"
            style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
          >
            {[
              { value: "40,000+", label: "Pre-Screened Profiles" },
              { value: "6,000+",  label: "Offers Made Annually"  },
              { value: "160+",    label: "Clients Served"        },
              { value: "330+",    label: "Deployment Locations"  },
              { value: "8,000+",  label: "Interviews Annually"   },
            ].map((s, i) => (
              <div
                key={s.label}
                className="flex flex-col px-4 sm:px-5"
                style={{ borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.07)" : "none" }}
              >
                <span
                  className="text-[18px] md:text-[21px] font-bold"
                  style={{ color: "#2E7CF6", fontFamily: "var(--font-sans)" }}
                >
                  {s.value}
                </span>
                <span className="text-[11px] text-white/42 mt-0.5 leading-tight">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
