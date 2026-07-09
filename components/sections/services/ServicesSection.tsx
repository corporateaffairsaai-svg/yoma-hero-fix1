"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ease: [number, number, number, number] = [0.19, 1, 0.22, 1];

// ── ALL 8 SERVICES — LOCKED COPY (verbatim from YOMA_Homepage_Content_v4.docx) ─
const SERVICES = [
  {
    title: "General Staffing",
    description: "When your business needs people quickly and in volume, the sourcing and screening process can't slow you down. Our general staffing service covers contract hiring, staff augmentation, third-party staffing, and managed services across industries. We handle the sourcing, vetting, and deployment so your operations keep moving.",
    img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=75&auto=format&fit=crop",
    href: "/services/general-staffing",
    accent: "#2E7CF6",
  },
  {
    title: "Industrial Staffing",
    description: "A production line that stops because of a staffing gap costs real money. We know the difference between a role that needs a trained operator and one that needs someone who can be job-ready in two days. Our industrial staffing service deploys skilled and semi-skilled workers across manufacturing, logistics, and supply chain environments. Compliance and physical role requirements are built into our screening, not treated as an afterthought once someone is already onsite.",
    img: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=600&q=75&auto=format&fit=crop",
    href: "/services/industrial-staffing",
    accent: "#F7941D",
  },
  {
    title: "Gig Staffing",
    description: "For enterprises that need flexible, on-demand workforce deployment, YOMA operates My Dehari, a dedicated gig staffing platform built for blue-collar and semi-skilled workers. My Dehari connects businesses with verified gig workers across Quick Commerce, Logistics, Retail, and Manufacturing, with an average deployment time of 24 hours. Fast, flexible, and fully managed.",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=75&auto=format&fit=crop",
    href: "/services/gig-staffing",
    accent: "#2E7CF6",
  },
  {
    title: "IT Staffing",
    description: "Hiring good tech talent is hard. Hiring it fast is harder. Our IT staffing services place developers, cybersecurity specialists, data engineers, and IT project professionals across permanent, contract, and augmentation models. We work with both product companies and enterprises, and we understand what a technically strong candidate profile actually looks like.",
    img: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=75&auto=format&fit=crop",
    href: "/services/it-staffing",
    accent: "#F7941D",
  },
  {
    title: "Permanent Staffing",
    description: "A bad permanent hire costs far more than a slow one. Our permanent staffing practice covers lateral hiring, middle management, and RPO engagements for clients who need structured, thorough hiring processes at scale. We reduce time-to-fill without cutting corners on the quality of shortlists.",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=75&auto=format&fit=crop",
    href: "/services/permanent-staffing",
    accent: "#2E7CF6",
  },
  {
    title: "Government Schemes",
    description: "NATS and NAPS are underused by most businesses, mainly because the administrative complexity puts people off. We manage the entire process, from scheme eligibility and enrolment to compliance tracking and reporting. You get a cost-effective workforce development channel without adding operational load to your HR team.",
    img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=75&auto=format&fit=crop",
    href: "/services/government-schemes",
    accent: "#F7941D",
  },
  {
    title: "Background Verification",
    description: "Hiring risk starts before day one. Our background verification service runs global checks covering employment history, criminal records, education credentials, reference verification, and identity validation. We work across both domestic and international hiring contexts, giving your team a complete, verified picture before any offer is confirmed.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=75&auto=format&fit=crop",
    href: "/services/background-verification",
    accent: "#2E7CF6",
  },
  {
    title: "Payroll & Compliance",
    description: "Payroll errors and compliance gaps are expensive in ways that go beyond the fine. Our payroll and statutory compliance service manages salary processing, PF, ESI, TDS, and labour law adherence for your workforce. Whether you have 50 people on contract or 5,000 on third-party rolls, we keep it accurate, on time, and fully compliant.",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=75&auto=format&fit=crop",
    href: "/services/payroll-compliance",
    accent: "#F7941D",
  },
];

function ServiceCard({ svc, index }: { svc: typeof SERVICES[0]; index: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-70px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.06, ease }}
    >
      <motion.a
        href={svc.href}
        whileHover={{ y: -5, transition: { duration: 0.2, ease } }}
        className="group relative flex flex-col h-full rounded-2xl overflow-hidden cursor-pointer"
        style={{
          background: "#0F1C33",
          border: "1px solid rgba(255,255,255,0.07)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.25)",
        }}
      >
        {/* Photography */}
        <div className="relative h-44 overflow-hidden shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={svc.img}
            alt={svc.title}
            className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-[1.06]"
            loading="lazy"
          />
          {/* Gradient scrim */}
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to bottom, rgba(7,20,38,0.15) 0%, rgba(15,28,51,0.72) 100%)" }}
            aria-hidden="true"
          />
          {/* Accent top stripe */}
          <div
            className="absolute top-0 left-0 right-0 h-[2px]"
            style={{ background: svc.accent }}
            aria-hidden="true"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-5">
          <h3
            className="text-[15px] font-bold text-white mb-2"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {svc.title}
          </h3>
          <p className="text-[12px] text-white/48 leading-relaxed flex-1 line-clamp-4">
            {svc.description}
          </p>

          <div
            className="inline-flex items-center gap-1.5 mt-4 text-[13px] font-semibold transition-colors"
            style={{ color: svc.accent }}
          >
            Learn more
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Hover border glow */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{ border: `1px solid ${svc.accent}50` }}
          aria-hidden="true"
        />
        {/* Hover bottom accent */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: svc.accent }}
          aria-hidden="true"
        />
      </motion.a>
    </motion.div>
  );
}

export default function ServicesSection() {
  const headerRef  = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px 0px" });

  return (
    <section
      id="services"
      aria-label="YOMA staffing services"
      className="relative w-full"
      style={{ background: "#071426", paddingTop: "96px", paddingBottom: "96px" }}
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.022]"
        style={{
          backgroundImage: "radial-gradient(circle, #2E7CF6 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute top-0 left-0 w-[700px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(46,124,246,0.09) 0%, transparent 65%)", filter: "blur(40px)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── LOCKED HEADER ── */}
        <div ref={headerRef} className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, ease }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[rgba(46,124,246,0.35)] bg-[rgba(46,124,246,0.08)] mb-5"
          >
            <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#93c5fd]">Our Services</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.07, ease }}
            className="font-bold text-white leading-tight mb-4 max-w-3xl"
            style={{ fontSize: "clamp(1.65rem, 3vw, 2.75rem)", fontFamily: "var(--font-sans)", letterSpacing: "-0.03em" }}
          >
            Comprehensive Staffing Services and Staffing Solutions for Every Workforce Need
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={headerInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.13 }}
            className="text-white/44 max-w-3xl leading-relaxed"
            style={{ fontSize: "clamp(0.9rem, 1.2vw, 1rem)" }}
          >
            Whether you need to deploy 500 frontline workers before peak season, hire a mid-level manager without a six-month search, or hand off your entire payroll function to a team that knows labour law inside out, you need a staffing agency with the depth and range to handle all of it. YOMA&apos;s services are built around the realities of how enterprises in India actually hire, not a theoretical model.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={headerInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-5"
          >
            <a
              href="/contact"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-xl text-[13px] font-semibold text-white border border-[rgba(46,124,246,0.38)] hover:bg-[rgba(46,124,246,0.10)] hover:border-[rgba(46,124,246,0.60)] transition-all duration-200"
            >
              Speak to an Expert <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-5">
          {SERVICES.map((s, i) => <ServiceCard key={s.title} svc={s} index={i} />)}
        </div>

        {/* ── LOCKED BOTTOM CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mt-10 text-center"
        >
          <a
            href="/contact"
            className="inline-flex items-center gap-2 h-11 px-7 rounded-xl text-[14px] font-bold text-white transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_24px_rgba(46,124,246,0.38)]"
            style={{ background: "linear-gradient(135deg, #2E7CF6 0%, #2066d4 100%)" }}
          >
            Talk to an Expert <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
