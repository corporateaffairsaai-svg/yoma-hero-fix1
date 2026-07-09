"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

const ease: [number, number, number, number] = [0.19, 1, 0.22, 1];

export default function CTASection() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <section
      ref={ref}
      id="cta-band"
      aria-label="Contact YOMA"
      className="relative w-full overflow-hidden"
      style={{ paddingTop: "96px", paddingBottom: "96px" }}
    >
      {/* Background: dark navy with corporate photo */}
      <div className="absolute inset-0" style={{ background: "#071426" }} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1920&q=65&auto=format&fit=crop"
          alt=""
          className="w-full h-full object-cover"
          style={{ opacity: 0.12 }}
          loading="lazy"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(7,20,38,0.95) 0%, rgba(15,28,51,0.88) 100%)" }}
          aria-hidden="true"
        />
      </div>

      {/* Blue glow from bottom center */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[350px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(46,124,246,0.18) 0%, transparent 70%)", filter: "blur(50px)" }}
        aria-hidden="true"
      />
      {/* Top accent line */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(46,124,246,0.35), rgba(247,148,29,0.25), transparent)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* ── LOCKED HEADING ── */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.60, delay: 0.06, ease }}
          className="font-bold text-white leading-tight mb-5"
          style={{ fontSize: "clamp(1.75rem, 3.6vw, 3.1rem)", fontFamily: "var(--font-sans)", letterSpacing: "-0.03em" }}
        >
          Your Current Staffing Agency Not Delivering?{" "}
          <span
            style={{
              background: "linear-gradient(130deg, #60a5fa 0%, #2E7CF6 60%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Here is What Different Looks Like.
          </span>
        </motion.h2>

        {/* ── LOCKED BODY ── */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.50, delay: 0.14 }}
          className="text-white/50 max-w-2xl mx-auto leading-relaxed mb-4"
          style={{ fontSize: "clamp(0.93rem, 1.25vw, 1.02rem)", fontFamily: "var(--font-body)" }}
        >
          Time-to-fill is too long. Quality varies by location. The vendor promised a lot and delivered something else. These are not unusual complaints. They come up in almost every first conversation we have with a new client. YOMA&apos;s staffing solutions are built around 330+ deployment locations, sector-specific talent pools that are maintained year-round, and one point of accountability for everything. Not a different contact for every problem.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.45, delay: 0.20 }}
          className="text-white/65 font-medium italic mb-10"
          style={{ fontSize: "clamp(0.95rem, 1.25vw, 1.05rem)" }}
        >
          If that sounds like what you have been looking for, let&apos;s talk.
        </motion.p>

        {/* ── LOCKED CTA: "Get Started Today" ── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.50, delay: 0.26, ease }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="/contact"
            className="inline-flex items-center gap-2 h-13 px-8 rounded-xl text-white font-bold text-[15px] transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_32px_rgba(46,124,246,0.45)] hover:scale-[1.02] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7CF6]"
            style={{ background: "linear-gradient(135deg, #2E7CF6 0%, #2066d4 100%)", height: "52px" }}
          >
            Get Started Today
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href="tel:18001021345"
            className="inline-flex items-center gap-2.5 px-7 rounded-xl text-white/72 font-semibold text-[15px] border border-white/14 hover:border-[rgba(46,124,246,0.40)] hover:text-white hover:bg-[rgba(46,124,246,0.07)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7CF6]"
            style={{ height: "52px" }}
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            1800-102-1345
          </a>
        </motion.div>
      </div>
    </section>
  );
}
