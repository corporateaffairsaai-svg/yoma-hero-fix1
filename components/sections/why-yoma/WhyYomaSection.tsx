"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const ease: [number, number, number, number] = [0.19, 1, 0.22, 1];

// ── LOCKED CONTENT — all text from YOMA_Homepage_Content_v4.docx ──────────────
// The "Why YOMA" section uses the Service section copy mapped to alternating blocks.
const BLOCKS = [
  {
    eyebrow: "General & Industrial Staffing",
    title: "When your business needs people quickly and in volume, the sourcing and screening process can't slow you down.",
    body: "Our general staffing service covers contract hiring, staff augmentation, third-party staffing, and managed services across industries. We handle the sourcing, vetting, and deployment so your operations keep moving.",
    stats: [
      { v: "40,000+", l: "Pre-Screened Profiles" },
      { v: "72h",     l: "Onboarding SLA"        },
      { v: "330+",    l: "Deployment Locations"  },
    ],
    points: [
      "Contract hiring and staff augmentation",
      "Third-party staffing and managed services",
      "Skilled and semi-skilled workforce deployment",
      "Compliance and physical role requirements built into screening",
    ],
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=700&q=80&auto=format&fit=crop",
    imgRight: false,
    accentColor: "#2E7CF6",
  },
  {
    eyebrow: "Payroll & Compliance",
    title: "Payroll errors and compliance gaps are expensive in ways that go beyond the fine.",
    body: "Our payroll and statutory compliance service manages salary processing, PF, ESI, TDS, and labour law adherence for your workforce. Whether you have 50 people on contract or 5,000 on third-party rolls, we keep it accurate, on time, and fully compliant.",
    stats: [
      { v: "160+",  l: "Clients Served"        },
      { v: "0",     l: "Compliance Penalties"  },
      { v: "8,000+",l: "Interviews / Year"     },
    ],
    points: [
      "Salary processing, PF, ESI, TDS management",
      "Labour law adherence across all Indian states",
      "Accurate, on-time payroll for 50–5,000+ workers",
      "End-to-end statutory compliance management",
    ],
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=700&q=80&auto=format&fit=crop",
    imgRight: true,
    accentColor: "#F7941D",
  },
  {
    eyebrow: "Background Verification",
    title: "Hiring risk starts before day one.",
    body: "Our background verification service runs global checks covering employment history, criminal records, education credentials, reference verification, and identity validation. We work across both domestic and international hiring contexts, giving your team a complete, verified picture before any offer is confirmed.",
    stats: [
      { v: "24–72h", l: "BGV Turnaround" },
      { v: "100%",   l: "Global Coverage" },
      { v: "6,000+", l: "Offers / Year"  },
    ],
    points: [
      "Employment history and criminal record checks",
      "Education credentials and reference verification",
      "Identity validation across domestic and international contexts",
      "Complete verified picture before any offer is confirmed",
    ],
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=80&auto=format&fit=crop",
    imgRight: false,
    accentColor: "#2E7CF6",
  },
];

function Block({ block, index }: { block: typeof BLOCKS[0]; index: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <div
      ref={ref}
      className={cn(
        "grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16 items-center",
        index > 0 ? "mt-24 md:mt-32" : ""
      )}
    >
      {/* Image */}
      <motion.div
        initial={{ opacity: 0, x: block.imgRight ? 36 : -36 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.65, ease }}
        className={cn("relative", block.imgRight ? "lg:order-last" : "")}
      >
        <div className="relative rounded-3xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={block.img}
            alt={block.eyebrow}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(135deg, rgba(7,20,38,0.45) 0%, rgba(7,20,38,0.08) 100%)" }}
            aria-hidden="true"
          />
        </div>

        {/* Floating stat chip */}
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.35, ease }}
          className={cn(
            "absolute -bottom-5 p-4 rounded-2xl",
            block.imgRight ? "-left-5" : "-right-5"
          )}
          style={{
            background: "#0F1C33",
            border: "1px solid rgba(46,124,246,0.25)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 16px 40px rgba(0,0,0,0.45)",
          }}
        >
          <div className="grid grid-cols-3 gap-4">
            {block.stats.map((s) => (
              <div key={s.l} className="text-center">
                <p
                  className="text-xl font-bold leading-none"
                  style={{ color: block.accentColor, fontFamily: "var(--font-sans)" }}
                >
                  {s.v}
                </p>
                <p className="text-[10px] text-white/40 mt-1 leading-tight">{s.l}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Text */}
      <motion.div
        initial={{ opacity: 0, x: block.imgRight ? -36 : 36 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.65, delay: 0.08, ease }}
        className="flex flex-col gap-5"
      >
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 w-fit">
          <span
            className="text-[11px] font-bold uppercase tracking-[0.14em]"
            style={{ color: block.accentColor }}
          >
            {block.eyebrow}
          </span>
        </div>

        {/* ── LOCKED TITLE ── */}
        <h3
          className="text-white font-bold leading-snug"
          style={{
            fontSize: "clamp(1.3rem, 2.4vw, 2.1rem)",
            fontFamily: "var(--font-sans)",
            letterSpacing: "-0.025em",
          }}
        >
          {block.title}
        </h3>

        {/* ── LOCKED BODY ── */}
        <p
          className="text-white/52 leading-relaxed"
          style={{ fontSize: "clamp(0.93rem, 1.2vw, 1rem)", fontFamily: "var(--font-body)" }}
        >
          {block.body}
        </p>

        {/* Points */}
        <ul className="space-y-2.5">
          {block.points.map((pt) => (
            <li key={pt} className="flex items-start gap-2.5 text-[14px] text-white/68">
              <CheckCircle2
                className="w-4 h-4 shrink-0 mt-0.5"
                style={{ color: block.accentColor }}
                aria-hidden="true"
              />
              {pt}
            </li>
          ))}
        </ul>

        <a
          href="/services"
          className="inline-flex items-center gap-1.5 text-[14px] font-semibold transition-colors mt-1 group"
          style={{ color: block.accentColor }}
        >
          Learn more
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
      </motion.div>
    </div>
  );
}

export default function WhyYomaSection() {
  const headerRef  = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px 0px" });

  return (
    <section
      id="why-yoma"
      aria-label="Why choose YOMA"
      className="relative w-full"
      style={{ background: "#071426", paddingTop: "96px", paddingBottom: "120px" }}
    >
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(46,124,246,0.30), transparent)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header — kept minimal, content lives in the blocks */}
        <div ref={headerRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[rgba(46,124,246,0.35)] bg-[rgba(46,124,246,0.08)] mb-5"
          >
            <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#93c5fd]">
              Why YOMA
            </span>
          </motion.div>

          {/* ── LOCKED HEADING from Services intro ── */}
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.07, ease }}
            className="font-bold text-white leading-tight mb-4 max-w-3xl mx-auto"
            style={{
              fontSize: "clamp(1.7rem, 3vw, 2.7rem)",
              fontFamily: "var(--font-sans)",
              letterSpacing: "-0.03em",
            }}
          >
            Comprehensive Staffing Services and Staffing Solutions for Every Workforce Need
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={headerInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="text-white/45 max-w-2xl mx-auto leading-relaxed"
            style={{ fontSize: "clamp(0.9rem, 1.3vw, 1rem)" }}
          >
            Whether you need to deploy 500 frontline workers before peak season, hire a mid-level manager without a six-month search, or hand off your entire payroll function to a team that knows labour law inside out, you need a staffing agency with the depth and range to handle all of it.
          </motion.p>
        </div>

        {/* Alternating blocks */}
        {BLOCKS.map((block, i) => (
          <Block key={block.eyebrow} block={block} index={i} />
        ))}
      </div>
    </section>
  );
}
