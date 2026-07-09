"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const ease: [number, number, number, number] = [0.19, 1, 0.22, 1];

// ── ALL 5 TESTIMONIALS — VERBATIM LOCKED COPY FROM DOC ───────────────────────
const TESTIMONIALS = [
  {
    quote: "We know that services will be through, up to date and will be delivered with highest professionalism.",
    author: "Himanshu Sabharwal",
    title: "Associate Manager",
    company: "Marico India",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80&auto=format&fit=crop",
  },
  {
    quote: "What I notice about the team as they are always ready to take that extra mile to fulfil the requirements. Looking forward for many more years of fruitful relation with YOMA",
    author: "Anand Krishnan",
    title: "Channel Manager",
    company: "Loreal India",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1556157382-97eda2f9e2bf?w=120&q=80&auto=format&fit=crop",
  },
  {
    quote: "Brilliant communication & strong talent are the hallmark of their services and it's a pleasure to have such asset available to us",
    author: "Rahul Jha",
    title: "Acquisition Coordinator",
    company: "WaterAid",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&q=80&auto=format&fit=crop",
  },
  {
    quote: "For nearly two years, YOMA has been our backbone for seamless onboarding, payroll, and end-to-end HR operations at Pocket FM. Their speed, support, and ability to deliver the right talent make them an essential partner in our growth journey.",
    author: "Bhagyashree",
    title: "HR",
    company: "Pocket FM",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&q=80&auto=format&fit=crop",
  },
  {
    quote: "YOMA closed 1,000+ hires for Paytm by deeply understanding our business needs. A holistic, reliable partner powering our expansion in South India.",
    author: "Kunal",
    title: "VP",
    company: "Paytm (Wallet business in South)",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1560250097-0dc05ae5dbdb?w=120&q=80&auto=format&fit=crop",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const headerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(headerRef, { once: true, margin: "-60px 0px" });

  const next = () => setActive((a) => (a + 1) % TESTIMONIALS.length);
  const prev = () => setActive((a) => (a - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const t = TESTIMONIALS[active];

  return (
    <section
      id="testimonials"
      aria-label="Client testimonials"
      className="relative w-full"
      style={{ background: "#071426", paddingTop: "96px", paddingBottom: "96px" }}
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-0 w-[600px] h-[500px] rounded-full opacity-[0.07]" style={{ background: "radial-gradient(ellipse, #F7941D 0%, transparent 65%)", filter: "blur(80px)" }} />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── LOCKED HEADING ── */}
        <div ref={headerRef} className="text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease }}
            className="font-bold text-white leading-tight"
            style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.8rem)", fontFamily: "var(--font-sans)", letterSpacing: "-0.03em" }}
          >
            Why They Choose Us
          </motion.h2>
        </div>

        {/* Testimonial layout */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-8 max-w-5xl mx-auto items-stretch">

          {/* Main quote card */}
          <div className="relative rounded-3xl p-8 md:p-10" style={{ background: "rgba(8,18,38,0.92)", border: "1px solid rgba(255,255,255,0.08)" }}>
            {/* Stars */}
            <div className="flex items-center gap-1 mb-6" aria-label={`${t.stars} out of 5 stars`}>
              {Array.from({ length: t.stars }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#F7941D] text-[#F7941D]" />
              ))}
            </div>

            <Quote className="w-8 h-8 text-[#2E7CF6] mb-5 opacity-55" aria-hidden="true" />

            {/* ── VERBATIM LOCKED QUOTE ── */}
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease }}
                className="text-white/78 text-lg md:text-xl leading-relaxed mb-8"
                style={{ fontFamily: "var(--font-body)" }}
              >
                &ldquo;{t.quote}&rdquo;
              </motion.blockquote>
            </AnimatePresence>

            {/* ── VERBATIM LOCKED ATTRIBUTION ── */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`author-${active}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-4"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.avatar} alt={t.author} className="w-14 h-14 rounded-full object-cover border-2 border-[rgba(46,124,246,0.4)]" />
                <div>
                  <p className="text-[15px] font-bold text-white" style={{ fontFamily: "var(--font-sans)" }}>{t.author}</p>
                  <p className="text-[13px] text-white/50 mt-0.5">{t.title}</p>
                  <p className="text-[12px] font-semibold mt-0.5" style={{ color: "#2E7CF6" }}>{t.company}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center gap-3 mt-8 pt-6 border-t border-white/8">
              <button type="button" onClick={prev} aria-label="Previous testimonial"
                className="flex items-center justify-center w-10 h-10 rounded-full border border-white/12 text-white/50 hover:text-white hover:border-[#2E7CF6] transition-all">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-2 flex-1">
                {TESTIMONIALS.map((_, i) => (
                  <button key={i} type="button" onClick={() => setActive(i)} aria-label={`Testimonial ${i + 1}`}
                    className={cn("transition-all duration-200 rounded-full", i === active ? "w-6 h-2" : "w-2 h-2 hover:opacity-70")}
                    style={{ background: i === active ? "#2E7CF6" : "rgba(255,255,255,0.2)" }} />
                ))}
              </div>
              <button type="button" onClick={next} aria-label="Next testimonial"
                className="flex items-center justify-center w-10 h-10 rounded-full border border-white/12 text-white/50 hover:text-white hover:border-[#2E7CF6] transition-all">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Metric card + compact previews */}
          <div className="flex flex-col gap-4">
            {/* Paytm callout metric */}
            <div className="rounded-3xl p-6 text-center" style={{ background: "linear-gradient(135deg, rgba(46,124,246,0.20) 0%, rgba(46,124,246,0.08) 100%)", border: "1px solid rgba(46,124,246,0.28)" }}>
              <p className="text-4xl font-bold text-white mb-2" style={{ fontFamily: "var(--font-sans)" }}>1,000+</p>
              <p className="text-[13px] text-white/45">Hires closed for Paytm</p>
            </div>

            {/* Other testimonial mini-cards */}
            {TESTIMONIALS.filter((_, i) => i !== active).slice(0, 2).map((ot) => (
              <button key={ot.author} type="button" onClick={() => setActive(TESTIMONIALS.indexOf(ot))}
                className="text-left rounded-2xl p-4 transition-all duration-200 hover:border-[rgba(46,124,246,0.35)]"
                style={{ background: "rgba(8,18,38,0.72)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="flex items-center gap-3 mb-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ot.avatar} alt={ot.author} className="w-8 h-8 rounded-full object-cover" />
                  <div>
                    <p className="text-[12px] font-semibold text-white/80">{ot.author}</p>
                    <p className="text-[11px] text-white/35">{ot.company}</p>
                  </div>
                </div>
                <p className="text-[12px] text-white/45 line-clamp-2">&ldquo;{ot.quote}&rdquo;</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
