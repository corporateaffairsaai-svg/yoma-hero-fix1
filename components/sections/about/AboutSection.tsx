"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ease: [number, number, number, number] = [0.19, 1, 0.22, 1];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef    = useRef<HTMLDivElement>(null);
  const inView     = useInView(cardRef, { once: true, margin: "-80px 0px" });

  // Subtle parallax on the image
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="About YOMA Business Solutions"
      className="relative w-full overflow-hidden"
      style={{ background: "#0F1C33", paddingTop: "96px", paddingBottom: "96px" }}
    >
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(46,124,246,0.30), transparent)" }}
        aria-hidden="true"
      />
      <div
        className="absolute top-0 right-0 w-[600px] h-[500px] rounded-full opacity-[0.07] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, #2E7CF6 0%, transparent 70%)", filter: "blur(60px)" }}
        aria-hidden="true"
      />

      <div ref={cardRef} className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_440px] gap-12 xl:gap-16 items-start">

          {/* ── LOCKED TEXT ───────────────────────────────────── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, ease }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[rgba(46,124,246,0.35)] bg-[rgba(46,124,246,0.08)] mb-6"
            >
              <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#93c5fd]">About YOMA</span>
            </motion.div>

            {/* ── LOCKED H2 ── */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.07, ease }}
              className="font-bold text-white leading-tight mb-7"
              style={{ fontSize: "clamp(1.65rem, 3vw, 2.75rem)", fontFamily: "var(--font-sans)", letterSpacing: "-0.03em" }}
            >
              India&apos;s Top Staffing Services Provider, Built for Business Scale
            </motion.h2>

            {/* ── LOCKED PARAGRAPHS ── */}
            {[
              "Hiring one person is straightforward. Hiring fifty people across six cities, within a compliance window, while keeping your existing operations running, is a different problem entirely. That is the problem YOMA Business Solutions was built to handle.",
              "We have been delivering staffing services across industries and geographies for years, backed by the BYLD Group\u2019s deep expertise in leadership development and organizational capability. That backing matters because workforce decisions don\u2019t happen in isolation. They connect to how your business is led, how your teams perform, and how well your operations hold up under pressure.",
              "160+ client relationships. 330+ deployment locations. As a staffing company operating at that kind of scale, our staffing services in India go well beyond filling vacancies. General and contract staffing, permanent hiring, IT staffing, gig workforce deployment, payroll, compliance, government apprenticeship schemes. The numbers behind us matter, but so does what they represent: 40,000+ pre-screened profiles, 8,000+ interviews a year, and clients like Paytm, L\u2019Oreal, Blinkit, and Dabur who keep coming back. When the pressure is on, our staffing solutions hold.",
            ].map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.10 + i * 0.09, ease }}
                className="text-[15px] text-white/55 leading-relaxed mb-5"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {para}
              </motion.p>
            ))}

            {/* ── LOCKED CTA: "Read More" ── */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.42 }}
            >
              <a
                href="/about"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-xl text-[13px] font-semibold text-white border border-[rgba(46,124,246,0.38)] hover:bg-[rgba(46,124,246,0.10)] hover:border-[rgba(46,124,246,0.60)] transition-all duration-200"
              >
                Read More <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* ── Visual column with parallax ───────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.12, ease }}
            className="relative"
          >
            {/* Image with parallax */}
            <div
              className="relative rounded-3xl overflow-hidden"
              style={{ aspectRatio: "4/5" }}
            >
              <motion.div style={{ y: imgY }} className="absolute inset-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=700&q=80&auto=format&fit=crop"
                  alt="YOMA Business Solutions corporate team in discussion"
                  className="w-full h-full object-cover"
                  style={{ height: "110%", marginTop: "-5%" }}
                  loading="lazy"
                />
              </motion.div>
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to bottom, rgba(15,28,51,0.10) 0%, rgba(7,20,38,0.55) 100%)" }}
                aria-hidden="true"
              />
            </div>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.5, ease }}
              className="absolute -bottom-5 -left-5 p-5 rounded-2xl"
              style={{
                background: "#071426",
                border: "1px solid rgba(46,124,246,0.28)",
                backdropFilter: "blur(16px)",
                boxShadow: "0 16px 40px rgba(0,0,0,0.50)",
              }}
            >
              <div className="grid grid-cols-2 gap-4">
                {[
                  { v: "160+",    l: "Clients"    },
                  { v: "330+",    l: "Locations"  },
                  { v: "40,000+", l: "Profiles"   },
                  { v: "8,000+",  l: "Interviews" },
                ].map((s) => (
                  <div key={s.l} className="text-center">
                    <p
                      className="text-[19px] font-bold leading-none"
                      style={{ color: "#2E7CF6", fontFamily: "var(--font-sans)" }}
                    >
                      {s.v}
                    </p>
                    <p className="text-[10px] text-white/38 mt-1">{s.l}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
