"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ease: [number, number, number, number] = [0.19, 1, 0.22, 1];

// ── ALL 8 INDUSTRIES — LOCKED COPY FROM DOC ──────────────────────────────────
const INDUSTRIES = [
  {
    name: "IT Staffing & GCC Staffing",
    desc: "Permanent, contract, and augmentation hiring for technology roles, including specialist support for Global Capability Centres setting up or expanding in India.",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&q=72&auto=format&fit=crop",
    href: "/industries/it-gcc",
  },
  {
    name: "BFSI",
    desc: "Compliant, high-quality hiring for sales, operations, risk, and compliance roles across banks, NBFCs, fintech firms, and insurance companies.",
    img: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=500&q=72&auto=format&fit=crop",
    href: "/industries/bfsi",
  },
  {
    name: "Manufacturing & Industrial",
    desc: "Skilled and semi-skilled workforce deployment for production, quality control, and plant operations, with full compliance management built in.",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&q=72&auto=format&fit=crop",
    href: "/industries/manufacturing",
  },
  {
    name: "Logistics, Supply Chain & E-Commerce",
    desc: "Fast-turnaround hiring for warehouse operations, last-mile delivery, fulfilment centres, and supply chain management roles.",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=500&q=72&auto=format&fit=crop",
    href: "/industries/logistics",
  },
  {
    name: "Healthcare & Pharma",
    desc: "Staffing solutions for hospitals, diagnostics, pharmaceutical companies, and healthcare service providers, with a strong understanding of regulatory and certification requirements.",
    img: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=500&q=72&auto=format&fit=crop",
    href: "/industries/healthcare",
  },
  {
    name: "Retail & FMCG",
    desc: "Frontline hiring, seasonal ramp-ups, and promoter deployments for retail chains and FMCG brands operating at scale across India.",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&q=72&auto=format&fit=crop",
    href: "/industries/retail-fmcg",
  },
  {
    name: "Telecom & Infrastructure",
    desc: "Field force hiring and project-based staffing for telecom operators, tower companies, and infrastructure businesses with distributed workforce needs.",
    img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&q=72&auto=format&fit=crop",
    href: "/industries/telecom",
  },
  {
    name: "Hospitality & Tourism",
    desc: "Permanent and contract hiring for hotels, travel companies, and hospitality groups, covering front-of-house, operations, and guest services roles.",
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=72&auto=format&fit=crop",
    href: "/industries/hospitality",
  },
];

export default function IndustriesSection() {
  const headerRef   = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px 0px" });

  return (
    <section
      id="industries"
      aria-label="Industries served by YOMA"
      className="relative w-full"
      style={{ background: "#071426", paddingTop: "96px", paddingBottom: "96px" }}
    >
      {/* Top accent */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(46,124,246,0.30), rgba(247,148,29,0.20), transparent)" }}
        aria-hidden="true"
      />
      <div
        className="absolute top-0 right-0 w-[700px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(247,148,29,0.06) 0%, transparent 65%)", filter: "blur(50px)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── LOCKED HEADER ── */}
        <div ref={headerRef} className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, ease }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[rgba(247,148,29,0.35)] bg-[rgba(247,148,29,0.08)] mb-5"
          >
            <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#fbb470]">Industries</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.07, ease }}
            className="font-bold text-white leading-tight mb-4 max-w-3xl"
            style={{ fontSize: "clamp(1.65rem, 3vw, 2.75rem)", fontFamily: "var(--font-sans)", letterSpacing: "-0.03em" }}
          >
            Industries Served by YOMA, Your Staffing Agency in India
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={headerInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.13 }}
            className="text-white/44 max-w-3xl leading-relaxed"
            style={{ fontSize: "clamp(0.9rem, 1.2vw, 1rem)" }}
          >
            Workforce challenges are not generic. Seasonal demand spikes in retail look nothing like compliance pressure in BFSI, and IT hiring timelines bear no resemblance to bulk blue-collar deployment in manufacturing. As a staffing company operating across India, we have built sector-specific processes because that is what actually delivers results.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {INDUSTRIES.map((ind, i) => (
            <motion.a
              key={ind.name}
              href={ind.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px 0px" }}
              transition={{ duration: 0.5, delay: i * 0.05, ease }}
              whileHover={{ y: -4, transition: { duration: 0.18, ease } }}
              className="group relative flex flex-col rounded-2xl overflow-hidden cursor-pointer"
              style={{
                background: "#0F1C33",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {/* Photo — grayscale-to-color on hover */}
              <div className="relative h-44 overflow-hidden shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ind.img}
                  alt={ind.name}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-[1.07]"
                  style={{ filter: "grayscale(40%) brightness(0.85)", transition: "filter 0.4s ease, transform 0.5s ease" }}
                  loading="lazy"
                />
                {/* Override filter on hover via inline group style — handled via data attr */}
                <style>{`.industry-card-img:hover { filter: grayscale(0%) brightness(1); }`}</style>

                {/* Overlay */}
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{ background: "linear-gradient(to bottom, rgba(7,20,38,0.10) 0%, rgba(15,28,51,0.72) 100%)" }}
                  aria-hidden="true"
                />
                {/* Blue accent border top — visible on hover */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "#2E7CF6" }}
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-col flex-1 p-4">
                <h3
                  className="text-[14px] font-bold text-white/90 mb-2 leading-snug"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {ind.name}
                </h3>
                <p className="text-[12px] text-white/44 leading-relaxed flex-1">{ind.desc}</p>

                <div
                  className="inline-flex items-center gap-1 mt-3 text-[12px] font-semibold text-[#2E7CF6] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                >
                  Learn more
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </div>

              {/* Blue accent border on all sides — hover */}
              <div
                className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-[rgba(46,124,246,0.38)] transition-all duration-300 pointer-events-none"
                aria-hidden="true"
              />
            </motion.a>
          ))}
        </div>

        {/* ── LOCKED CTA ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-10 text-center"
        >
          <a
            href="/contact"
            className="inline-flex items-center gap-2 h-10 px-5 rounded-xl text-[13px] font-semibold text-white border border-[rgba(46,124,246,0.38)] hover:bg-[rgba(46,124,246,0.10)] hover:border-[rgba(46,124,246,0.60)] transition-all duration-200"
          >
            Get in Touch <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
