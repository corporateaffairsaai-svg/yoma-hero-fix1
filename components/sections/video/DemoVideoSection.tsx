"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Play, X, ArrowRight, CheckCircle2,
  Brain, Users, DollarSign, Shield, FileCheck, BarChart3,
} from "lucide-react";

// ─── Constants ────────────────────────────────────────────────────────────────
const ease: [number, number, number, number] = [0.19, 1, 0.22, 1];

// Six stills that simulate the cinematic reel — real workforce photography
// from Unsplash (license: free for commercial use)
const FILM_STILLS = [
  {
    src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1600&q=85&auto=format&fit=crop",
    caption: "Enterprise workforce operations",
  },
  {
    src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1600&q=85&auto=format&fit=crop",
    caption: "AI-powered talent acquisition",
  },
  {
    src: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=1600&q=85&auto=format&fit=crop",
    caption: "Logistics & managed staffing",
  },
  {
    src: "https://images.unsplash.com/photo-1664575602276-acd073f104c1?w=1600&q=85&auto=format&fit=crop",
    caption: "HR technology & analytics",
  },
  {
    src: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=1600&q=85&auto=format&fit=crop",
    caption: "Healthcare & industrial workforce",
  },
  {
    src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1600&q=85&auto=format&fit=crop",
    caption: "Client success & onboarding",
  },
];

// Key capabilities shown beside the video
// ── LOCKED CAPABILITY LABELS from YOMA_Homepage_Content_v4.docx ──
const CAPABILITIES = [
  {
    icon: <Brain className="w-4 h-4" />,
    label: "AI-Powered Hiring",
    detail: "Tech-enabled talent matching across all industries",
    color: "#2E7CF6",
  },
  {
    icon: <Users className="w-4 h-4" />,
    label: "Managed Staffing",
    detail: "72-hour onboarding · 330+ deployment locations",
    color: "#2E7CF6",
  },
  {
    icon: <DollarSign className="w-4 h-4" />,
    label: "Payroll Automation",
    detail: "Salary processing, PF, ESI, TDS · fully compliant",
    color: "#F7941D",
  },
  {
    icon: <Shield className="w-4 h-4" />,
    label: "Compliance & Statutory",
    detail: "End-to-end labour law adherence · zero risk",
    color: "#F7941D",
  },
  {
    icon: <FileCheck className="w-4 h-4" />,
    label: "Background Verification",
    detail: "Global checks · employment, criminal, education",
    color: "#2E7CF6",
  },
  {
    icon: <BarChart3 className="w-4 h-4" />,
    label: "Workforce Analytics",
    detail: "40,000+ pre-screened profiles · 8,000+ interviews/year",
    color: "#2E7CF6",
  },
];

// ─── Film reel dot indicator ──────────────────────────────────────────────────
function ReelDots({ total, active }: { total: number; active: number }) {
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className="rounded-full transition-all duration-500"
          style={{
            width: i === active ? "20px" : "6px",
            height: "6px",
            background: i === active ? "#2E7CF6" : "rgba(255,255,255,0.25)",
          }}
        />
      ))}
    </div>
  );
}

// ─── Modal brand film ─────────────────────────────────────────────────────────
function BrandFilmModal({ onClose }: { onClose: () => void }) {
  const [stillIndex, setStillIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const DURATION = 8000; // ms per still
  const TOTAL = FILM_STILLS.length;

  // Advance slide every DURATION ms
  const startTimer = useCallback(() => {
    intervalRef.current = setInterval(() => {
      setStillIndex((i) => (i + 1) % TOTAL);
      setProgress(0);
    }, DURATION);
  }, [TOTAL]);

  useEffect(() => {
    if (!paused) startTimer();
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [paused, startTimer]);

  // Smooth progress bar
  useEffect(() => {
    if (paused) return;
    const tick = 50;
    const inc = (tick / DURATION) * 100;
    const t = setInterval(() => setProgress((p) => Math.min(p + inc, 100)), tick);
    return () => clearInterval(t);
  }, [stillIndex, paused]);

  // Close on Escape
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", fn);
    return () => document.removeEventListener("keydown", fn);
  }, [onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const still = FILM_STILLS[stillIndex];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-[600] flex items-center justify-center"
      style={{ background: "rgba(0,0,0,0.94)", backdropFilter: "blur(20px)" }}
      role="dialog"
      aria-modal="true"
      aria-label="YOMA Brand Film"
    >
      {/* Backdrop click closes */}
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6">

        {/* Close button */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div
              className="flex items-center justify-center w-8 h-8 rounded-full"
              style={{ background: "#2E7CF6" }}
              aria-hidden="true"
            >
              <span className="text-white font-bold text-[11px]">Y</span>
            </div>
            <div>
              <p className="text-white font-semibold text-sm" style={{ fontFamily: "var(--font-sans)" }}>
                YOMA Business Solutions
              </p>
              <p className="text-white/40 text-[11px]">Corporate Brand Film · {TOTAL} chapters</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close film"
            className="flex items-center justify-center w-10 h-10 rounded-full border border-white/15 text-white/60 hover:text-white hover:border-white/35 transition-all duration-150"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Film viewer */}
        <motion.div
          className="relative rounded-3xl overflow-hidden"
          style={{
            aspectRatio: "16 / 9",
            boxShadow: "0 40px 100px rgba(0,0,0,0.8), 0 0 0 1px rgba(46,124,246,0.25)",
          }}
        >
          {/* Current still with cross-fade */}
          <AnimatePresence mode="sync">
            <motion.div
              key={stillIndex}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={still.src}
                alt={still.caption}
                className="w-full h-full object-cover"
                style={{
                  // Very subtle Ken Burns zoom
                  animation: "kenBurns 8s linear forwards",
                }}
              />
            </motion.div>
          </AnimatePresence>

          {/* Cinematic gradient overlays */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.3) 100%)",
            }}
            aria-hidden="true"
          />
          {/* Side vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.4) 100%)",
            }}
            aria-hidden="true"
          />

          {/* Chapter title — cinematic subtitle style */}
          <div className="absolute bottom-0 left-0 right-0 px-8 pb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`caption-${stillIndex}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.5 }}
              >
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.14em] mb-1"
                  style={{ color: "#F7941D" }}
                >
                  Chapter {stillIndex + 1} of {TOTAL}
                </p>
                <p
                  className="text-white font-bold text-xl md:text-2xl"
                  style={{ fontFamily: "var(--font-sans)", letterSpacing: "-0.02em", textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}
                >
                  {still.caption}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* YOMA logo watermark */}
          <div className="absolute top-6 right-6">
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl"
              style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.1)" }}
            >
              <div className="w-5 h-5 rounded-md flex items-center justify-center" style={{ background: "#2E7CF6" }}>
                <span className="text-white font-bold text-[9px]">Y</span>
              </div>
              <span className="text-white/80 text-[11px] font-semibold" style={{ fontFamily: "var(--font-sans)" }}>YOMA</span>
            </div>
          </div>

          {/* Pause / play overlay on hover */}
          <motion.button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume film" : "Pause film"}
            className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200"
          >
            <div
              className="flex items-center justify-center w-14 h-14 rounded-full"
              style={{ background: "rgba(0,0,0,0.55)", border: "1px solid rgba(255,255,255,0.2)", backdropFilter: "blur(8px)" }}
            >
              {paused ? (
                <Play className="w-6 h-6 text-white fill-white ml-0.5" />
              ) : (
                <div className="flex gap-1">
                  <span className="w-1.5 h-5 rounded-full bg-white" aria-hidden="true" />
                  <span className="w-1.5 h-5 rounded-full bg-white" aria-hidden="true" />
                </div>
              )}
            </div>
          </motion.button>
        </motion.div>

        {/* Progress bar + dot navigation */}
        <div className="mt-5 flex items-center gap-5">
          {/* Progress rail */}
          <div className="flex-1 h-0.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.12)" }}>
            <motion.div
              className="h-full rounded-full"
              style={{
                width: `${(stillIndex / TOTAL) * 100 + (progress / TOTAL)}%`,
                background: "linear-gradient(to right, #2E7CF6, #F7941D)",
              }}
            />
          </div>

          <ReelDots total={TOTAL} active={stillIndex} />

          {/* Still counter */}
          <p className="text-[12px] font-semibold text-white/40 shrink-0 w-10 text-right">
            {String(stillIndex + 1).padStart(2, "0")}/{String(TOTAL).padStart(2, "0")}
          </p>
        </div>

        {/* Chapter navigation dots — clickable */}
        <div className="flex items-center justify-center gap-2 mt-4">
          {FILM_STILLS.map((s, i) => (
            <button
              key={s.caption}
              type="button"
              onClick={() => { setStillIndex(i); setProgress(0); }}
              aria-label={`Go to chapter ${i + 1}: ${s.caption}`}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-200 hover:opacity-100"
              style={{
                background: i === stillIndex ? "rgba(46,124,246,0.25)" : "transparent",
                border: `1px solid ${i === stillIndex ? "rgba(46,124,246,0.5)" : "rgba(255,255,255,0.1)"}`,
                opacity: i === stillIndex ? 1 : 0.55,
              }}
            >
              <span className="text-[11px] font-medium text-white/80 hidden sm:inline">{s.caption}</span>
              <span className="text-[11px] font-medium text-white/80 sm:hidden">{i + 1}</span>
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main section ─────────────────────────────────────────────────────────────
export default function DemoVideoSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [stillCycle, setStillCycle] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px 0px" });

  // Cycle the thumbnail through a few frames
  useEffect(() => {
    const t = setInterval(() => setStillCycle((c) => (c + 1) % 3), 5000);
    return () => clearInterval(t);
  }, []);

  // Lock scroll when modal open
  useEffect(() => {
    document.body.style.overflow = modalOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [modalOpen]);

  // Thumbnail stills (first 3 of the film reel)
  const THUMB_STILLS = FILM_STILLS.slice(0, 3);

  return (
    <>
      <section
        id="brand-film"
        aria-label="YOMA corporate brand film"
        className="relative w-full overflow-hidden"
        style={{ background: "#071426", paddingTop: "100px", paddingBottom: "100px" }}
      >
        {/* Background radial glow */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] rounded-full"
            style={{
              background: "radial-gradient(ellipse at center, rgba(46,124,246,0.10) 0%, transparent 70%)",
              filter: "blur(40px)",
            }}
          />
        </div>

        {/* Top accent line */}
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{ background: "linear-gradient(to right, transparent, rgba(46,124,246,0.4), rgba(247,148,29,0.3), transparent)" }}
          aria-hidden="true"
        />

        <div ref={sectionRef} className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* ── Section header ──────────────────────────────────── */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-5 border"
              style={{
                background: "rgba(247,148,29,0.08)",
                borderColor: "rgba(247,148,29,0.35)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#F7941D] animate-pulse" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#fbb470]">
                Corporate Brand Film
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.07, ease }}
              className="font-bold text-white leading-tight mb-5"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 3.75rem)",
                fontFamily: "var(--font-sans)",
                letterSpacing: "-0.03em",
              }}
            >
              See YOMA in Action
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="text-white/48 max-w-2xl mx-auto leading-relaxed"
              style={{ fontSize: "clamp(1rem, 1.5vw, 1.15rem)" }}
            >
              From AI-powered hiring to payroll, compliance and workforce
              management — watch how India&apos;s leading enterprises operate
              at scale on the YOMA platform.
            </motion.p>
          </div>

          {/* ── Main content: video + capabilities ──────────────── */}
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-8 xl:gap-10 items-stretch">

            {/* ── Video container ──────────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.18, ease }}
              className="flex flex-col"
            >
              {/* Film frame */}
              <div
                className="group relative cursor-pointer overflow-hidden"
                style={{
                  aspectRatio: "16 / 9",
                  borderRadius: "24px",
                  border: "1px solid rgba(46,124,246,0.22)",
                  boxShadow: "0 48px 96px rgba(0,0,0,0.65), 0 0 0 1px rgba(46,124,246,0.12)",
                }}
                onClick={() => setModalOpen(true)}
                role="button"
                tabIndex={0}
                aria-label="Play YOMA corporate brand film"
                onKeyDown={(e) => e.key === "Enter" && setModalOpen(true)}
              >
                {/* Cycling thumbnail */}
                <AnimatePresence mode="sync">
                  <motion.div
                    key={stillCycle}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.4, ease: "easeInOut" }}
                    className="absolute inset-0"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={THUMB_STILLS[stillCycle].src}
                      alt={THUMB_STILLS[stillCycle].caption}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Cinematic overlays */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: "linear-gradient(to top, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.25) 100%)" }}
                  aria-hidden="true"
                />
                {/* Side vignette */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.35) 100%)" }}
                  aria-hidden="true"
                />
                {/* Blue side tint for brand */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-25"
                  style={{ background: "linear-gradient(to right, rgba(46,124,246,0.4) 0%, transparent 35%)" }}
                  aria-hidden="true"
                />

                {/* ── Central play button ──────────────────────── */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-5">
                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="relative"
                    aria-hidden="true"
                  >
                    {/* Outer pulse ring */}
                    <span
                      className="absolute inset-0 rounded-full animate-ping"
                      style={{ background: "rgba(46,124,246,0.35)", animationDuration: "2.5s" }}
                    />
                    {/* Second ring */}
                    <span
                      className="absolute -inset-3 rounded-full border opacity-40"
                      style={{ borderColor: "rgba(46,124,246,0.5)" }}
                    />
                    {/* Play disk */}
                    <div
                      className="relative flex items-center justify-center w-24 h-24 rounded-full"
                      style={{
                        background: "linear-gradient(135deg, #2E7CF6 0%, #2066d4 100%)",
                        boxShadow: "0 8px 40px rgba(46,124,246,0.55), 0 0 0 2px rgba(255,255,255,0.12)",
                      }}
                    >
                      <Play className="w-9 h-9 text-white fill-white ml-1.5" />
                    </div>
                  </motion.div>

                  <div className="text-center">
                    <p
                      className="text-white font-bold text-xl tracking-tight"
                      style={{ fontFamily: "var(--font-sans)", textShadow: "0 2px 16px rgba(0,0,0,0.8)" }}
                    >
                      Watch Brand Film
                    </p>
                    <p className="text-white/50 text-sm mt-1">
                      6 chapters · Corporate workforce story
                    </p>
                  </div>
                </div>

                {/* ── Hover overlay ─────────────────────────────── */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                  style={{ background: "linear-gradient(135deg, rgba(46,124,246,0.12) 0%, transparent 60%)" }}
                  aria-hidden="true"
                />

                {/* ── YOMA badge top-left ───────────────────────── */}
                <div
                  className="absolute top-5 left-5 flex items-center gap-2 px-3 py-1.5 rounded-xl"
                  style={{
                    background: "rgba(6,14,30,0.70)",
                    border: "1px solid rgba(255,255,255,0.10)",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  <div
                    className="w-5 h-5 rounded-md flex items-center justify-center shrink-0"
                    style={{ background: "#2E7CF6" }}
                    aria-hidden="true"
                  >
                    <span className="text-white font-bold text-[9px]">Y</span>
                  </div>
                  <span className="text-white/80 text-[11px] font-semibold" style={{ fontFamily: "var(--font-sans)" }}>
                    YOMA Business Solutions
                  </span>
                </div>

                {/* ── Chapter count badge bottom-right ─────────── */}
                <div
                  className="absolute bottom-5 right-5 flex items-center gap-2 px-3 py-1.5 rounded-xl text-[12px] font-semibold text-white"
                  style={{
                    background: "rgba(6,14,30,0.72)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F7941D] shrink-0" aria-hidden="true" />
                  6 Chapters
                </div>

                {/* Bottom film meta */}
                <div
                  className="absolute bottom-0 left-0 right-0 px-6 pb-5"
                >
                  <ReelDots total={3} active={stillCycle} />
                </div>
              </div>

              {/* ── Below video: CTA ─────────────────────────────── */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.55, ease }}
                className="flex flex-col sm:flex-row items-center gap-4 mt-6"
              >
                <a
                  href="/demo"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-2xl text-white font-bold text-[14px] transition-all duration-200 hover:shadow-[0_0_28px_rgba(46,124,246,0.45)] hover:scale-[1.02] active:scale-[0.99]"
                  style={{ background: "linear-gradient(135deg, #2E7CF6 0%, #2066d4 100%)" }}
                >
                  Book a Free Demo
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-2xl text-white/70 font-semibold text-[14px] border border-white/12 hover:border-[rgba(46,124,246,0.45)] hover:text-white hover:bg-[rgba(46,124,246,0.08)] transition-all duration-200"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Watch Film
                </button>
              </motion.div>
            </motion.div>

            {/* ── Capabilities sidebar ─────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.28, ease }}
              className="flex flex-col"
            >
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/35 mb-5"
              >
                What the film covers
              </p>

              <div className="flex flex-col gap-2 flex-1">
                {CAPABILITIES.map((cap, i) => (
                  <motion.div
                    key={cap.label}
                    initial={{ opacity: 0, x: 14 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.32 + i * 0.07, ease }}
                    className="group flex items-start gap-3.5 p-4 rounded-2xl transition-all duration-200 hover:border-[rgba(46,124,246,0.3)] hover:bg-[rgba(46,124,246,0.05)] cursor-default"
                    style={{
                      border: "1px solid rgba(255,255,255,0.06)",
                      background: "rgba(8,18,38,0.60)",
                    }}
                  >
                    {/* Icon circle */}
                    <span
                      className="flex items-center justify-center w-8 h-8 rounded-xl shrink-0 mt-0.5 transition-colors duration-200"
                      style={{
                        background: `${cap.color}18`,
                        color: cap.color,
                      }}
                      aria-hidden="true"
                    >
                      {cap.icon}
                    </span>

                    <div className="min-w-0">
                      <p
                        className="text-[14px] font-semibold text-white/85 leading-snug"
                        style={{ fontFamily: "var(--font-sans)" }}
                      >
                        {cap.label}
                      </p>
                      <p className="text-[12px] text-white/38 mt-0.5 leading-tight">
                        {cap.detail}
                      </p>
                    </div>

                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      style={{ color: cap.color }}
                      aria-hidden="true"
                    />
                  </motion.div>
                ))}
              </div>

              {/* Stat strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.85 }}
                className="mt-5 pt-5 border-t grid grid-cols-3 gap-4 text-center"
                style={{ borderColor: "rgba(255,255,255,0.07)" }}
              >
                {[
                  { v: "500+",  l: "Clients"   },
                  { v: "150+",  l: "Cities"    },
                  { v: "24×7",  l: "Support"   },
                ].map((s) => (
                  <div key={s.l}>
                    <p
                      className="text-xl font-bold text-white"
                      style={{ color: "#2E7CF6", fontFamily: "var(--font-sans)" }}
                    >
                      {s.v}
                    </p>
                    <p className="text-[11px] text-white/38 mt-0.5">{s.l}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom accent line */}
        <div
          className="absolute inset-x-0 bottom-0 h-px"
          style={{ background: "linear-gradient(to right, transparent, rgba(247,148,29,0.3), rgba(46,124,246,0.3), transparent)" }}
          aria-hidden="true"
        />
      </section>

      {/* ── Modal ─────────────────────────────────────────────── */}
      <AnimatePresence>
        {modalOpen && <BrandFilmModal onClose={() => setModalOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
