"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  TrendingUp,
  CircleCheck,
  Activity,
  BarChart3,
  Zap,
  Clock,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

const easeExpo: [number, number, number, number] = [0.19, 1, 0.22, 1];

// ─── Mini bar chart ───────────────────────────────────────────────────────────
function MiniBarChart({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  return (
    <div className="flex items-end gap-1 h-10" aria-hidden="true">
      {data.map((v, i) => (
        <motion.div
          key={i}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.05 * i, ease: easeExpo }}
          style={{
            height: `${(v / max) * 100}%`,
            background: i === data.length - 1 ? color : `${color}45`,
            borderRadius: "2px",
            flex: 1,
            originY: 1,
          }}
        />
      ))}
    </div>
  );
}

// ─── Progress bar ─────────────────────────────────────────────────────────────
function ProgressBar({
  value,
  color,
  label,
  sub,
}: {
  value: number;
  color: string;
  label: string;
  sub: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[11px] text-white/70 font-medium">{label}</span>
        <span className="text-[11px] font-bold" style={{ color }}>{sub}</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, ease: easeExpo }}
        />
      </div>
    </div>
  );
}

// ─── KPI chip ─────────────────────────────────────────────────────────────────
function KpiChip({
  icon,
  label,
  value,
  trend,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  trend: string;
  color: string;
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 rounded-xl border"
         style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.06)" }}>
      <span
        className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0"
        style={{ background: `${color}20` }}
        aria-hidden="true"
      >
        <span style={{ color }}>{icon}</span>
      </span>
      <div className="min-w-0">
        <p className="text-[10px] text-white/45 leading-none mb-0.5">{label}</p>
        <p className="text-sm font-bold text-white leading-none">{value}</p>
      </div>
      <span className="ml-auto text-[10px] font-semibold text-[#F7941D] shrink-0">
        {trend}
      </span>
    </div>
  );
}

// ─── Hiring funnel ────────────────────────────────────────────────────────────
const FUNNEL_STAGES = [
  { label: "Applications", count: 1240, pct: 100, color: "#2E7CF6" },
  { label: "Screened",     count: 680,  pct: 55,  color: "#2E7CF6" },
  { label: "Interviewed",  count: 310,  pct: 30,  color: "#F7941D" },
  { label: "Offered",      count: 94,   pct: 12,  color: "#2E7CF6" },
  { label: "Joined",       count: 81,   pct: 9,   color: "#F7941D" },
];

function HiringFunnel() {
  return (
    <div className="space-y-2" aria-label="Hiring funnel">
      {FUNNEL_STAGES.map((stage, i) => (
        <div key={stage.label} className="flex items-center gap-3">
          <span className="text-[10px] text-white/45 w-20 shrink-0">{stage.label}</span>
          <div className="flex-1 h-5 rounded-sm overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
            <motion.div
              className="h-full rounded-sm"
              style={{ background: stage.color }}
              initial={{ width: 0 }}
              whileInView={{ width: `${stage.pct}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 * i, ease: easeExpo }}
            />
          </div>
          <span className="text-[10px] font-semibold text-white/70 w-10 text-right shrink-0">
            {stage.count.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── AI Matching feed ─────────────────────────────────────────────────────────
const MATCHES = [
  { name: "Priya S.",  role: "Sr. HR Manager",         score: 97, city: "Mumbai"    },
  { name: "Rahul K.",  role: "Payroll Specialist",      score: 94, city: "Bengaluru" },
  { name: "Anjali M.", role: "Compliance Analyst",      score: 91, city: "Delhi"     },
  { name: "Vikram T.", role: "Talent Acquisition Lead", score: 89, city: "Chennai"   },
];

function AiMatchFeed() {
  return (
    <div className="space-y-2" aria-label="AI talent matches">
      {MATCHES.map((m, i) => (
        <motion.div
          key={m.name}
          className="flex items-center gap-3 px-3 py-2 rounded-lg border"
          style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.05)" }}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.15 + 0.1 * i, ease: easeExpo }}
        >
          <span
            className="flex items-center justify-center w-7 h-7 rounded-full text-[10px] font-bold text-white shrink-0"
            style={{ background: `rgba(46,124,246,${0.35 + i * 0.08})` }}
            aria-hidden="true"
          >
            {m.name[0]}
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-semibold text-white leading-none truncate">{m.name}</p>
            <p className="text-[10px] text-white/40 leading-none mt-0.5 truncate">{m.role} · {m.city}</p>
          </div>
          <span
            className="shrink-0 text-[11px] font-bold px-2 py-0.5 rounded-full"
            style={{
              background: "rgba(247,148,29,0.12)",
              color: "#F7941D",
              border: "1px solid rgba(247,148,29,0.35)",
            }}
          >
            {m.score}%
          </span>
        </motion.div>
      ))}
    </div>
  );
}

// ─── Compliance status ────────────────────────────────────────────────────────
const COMPLIANCE_ITEMS = [
  { label: "PF Filing",   status: "Filed",   ok: true  },
  { label: "ESI Return",  status: "Filed",   ok: true  },
  { label: "PT Challan",  status: "Pending", ok: false },
  { label: "LWF",         status: "Filed",   ok: true  },
  { label: "TDS Return",  status: "Filed",   ok: true  },
];

function ComplianceStatus() {
  return (
    <div className="space-y-2" aria-label="Compliance status">
      {COMPLIANCE_ITEMS.map((item, i) => (
        <motion.div
          key={item.label}
          className="flex items-center justify-between"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.1 * i }}
        >
          <span className="text-[11px] text-white/55">{item.label}</span>
          <span
            className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full"
            style={
              item.ok
                ? { background: "rgba(247,148,29,0.12)",  color: "#F7941D", border: "1px solid rgba(247,148,29,0.30)"  }
                : { background: "rgba(247,148,29,0.12)",   color: "#F7941D", border: "1px solid rgba(247,148,29,0.30)"  }
            }
          >
            {item.ok ? (
              <CircleCheck className="w-2.5 h-2.5" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-2.5 h-2.5" aria-hidden="true" />
            )}
            {item.status}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

// ─── Animated counter widget ──────────────────────────────────────────────────
function AnimatedCounter({ target, suffix = "", label }: { target: number; suffix?: string; label: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const done = useRef(false);

  useEffect(() => {
    if (!inView || done.current) return;
    done.current = true;
    const steps = 50;
    let s = 0;
    const t = setInterval(() => {
      s++;
      setVal(Math.round((1 - Math.pow(1 - s / steps, 3)) * target));
      if (s >= steps) { setVal(target); clearInterval(t); }
    }, 1600 / steps);
    return () => clearInterval(t);
  }, [inView, target]);

  return (
    <div ref={ref} className="text-center">
      <p className="text-2xl font-bold text-white font-sans">
        {val.toLocaleString("en-IN")}{suffix}
      </p>
      <p className="text-[10px] text-white/40 mt-0.5">{label}</p>
    </div>
  );
}

// ─── Main PlatformPreview ─────────────────────────────────────────────────────

/**
 * PlatformPreview
 *
 * Animated SaaS dashboard mockup rendered entirely with DOM + Tailwind + Framer Motion.
 * No external images.
 */
export default function PlatformPreview() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const isVisible = useInView(wrapRef, { once: true, margin: "-100px 0px" });

  return (
    <motion.div
      ref={wrapRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: easeExpo }}
      className="relative"
      role="img"
      aria-label="YOMA platform dashboard preview showing hiring funnel, AI matching, payroll accuracy and compliance"
    >
      {/* Outer ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[32px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(46,124,246,0.18) 0%, transparent 70%)", filter: "blur(24px)" }}
      />

      {/* Dashboard frame */}
      <div
        className={cn(
          "relative rounded-[20px] overflow-hidden",
          "border border-[rgba(46,124,246,0.25)]",
          "shadow-[0_32px_80px_rgba(0,0,0,0.5)]"
        )}
        style={{ background: "rgba(13,20,32,0.96)", backdropFilter: "blur(24px)" }}
      >
        {/* Window chrome */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b" style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)" }}>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-3 h-3 rounded-full" style={{ background: "#ff5f57" }} />
            <span className="w-3 h-3 rounded-full" style={{ background: "#febc2e" }} />
            <span className="w-3 h-3 rounded-full" style={{ background: "#28c840" }} />
          </div>
          <span className="text-[11px] text-white/30 font-mono">yoma.platform / dashboard</span>
          <div className="flex items-center gap-1.5 text-[10px] text-[#F7941D]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F7941D] animate-pulse" aria-hidden="true" />
            Live
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">

          {/* KPI row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <KpiChip icon={<TrendingUp className="w-4 h-4" />}  label="Active Placements"  value="2,847"   trend="↑12%"  color="#2E7CF6" />
            <KpiChip icon={<Zap className="w-4 h-4" />}         label="AI Matches Today"   value="347"     trend="↑8%"   color="#F7941D" />
            <KpiChip icon={<CircleCheck className="w-4 h-4" />} label="Payroll Accuracy"   value="98.2%"   trend="↑0.3%" color="#F7941D" />
            <KpiChip icon={<Clock className="w-4 h-4" />}       label="Avg. Time-to-Fill"  value="11 days" trend="↓4d"   color="#2E7CF6" />
          </div>

          {/* Counter strip */}
          <div className="grid grid-cols-3 gap-3 py-3 px-4 rounded-xl border" style={{ background: "rgba(46,124,246,0.06)", borderColor: "rgba(46,124,246,0.2)" }}>
            <AnimatedCounter target={2847} label="Active Workers"    />
            <AnimatedCounter target={500}  suffix="+" label="Enterprise Clients" />
            <AnimatedCounter target={150}  suffix="+" label="Cities"             />
          </div>

          {/* Middle row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border p-4" style={{ background: "rgba(255,255,255,0.025)", borderColor: "rgba(255,255,255,0.06)" }}>
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] font-semibold text-white/65 uppercase tracking-wider">Hiring Funnel</p>
                <BarChart3 className="w-3.5 h-3.5 text-[#2E7CF6]" aria-hidden="true" />
              </div>
              <HiringFunnel />
            </div>

            <div className="rounded-xl border p-4" style={{ background: "rgba(255,255,255,0.025)", borderColor: "rgba(255,255,255,0.06)" }}>
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] font-semibold text-white/65 uppercase tracking-wider">AI Matching</p>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: "rgba(247,148,29,0.12)", color: "#F7941D", border: "1px solid rgba(247,148,29,0.30)" }}>Live</span>
              </div>
              <AiMatchFeed />
            </div>

            <div className="rounded-xl border p-4 space-y-4" style={{ background: "rgba(255,255,255,0.025)", borderColor: "rgba(255,255,255,0.06)" }}>
              <div>
                <p className="text-[11px] font-semibold text-white/65 uppercase tracking-wider mb-2.5">Payroll Accuracy</p>
                <div className="space-y-2">
                  <ProgressBar value={98.2} color="#F7941D" label="Processing"  sub="98.2%" />
                  <ProgressBar value={99.4} color="#2E7CF6" label="SLA Met"     sub="99.4%" />
                  <ProgressBar value={100}  color="#F7941D" label="On-time"     sub="100%"  />
                </div>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-white/65 uppercase tracking-wider mb-2">Recruitment Analytics</p>
                <MiniBarChart data={[38,52,44,68,60,76,70,85,74,92,82,100]} color="#2E7CF6" />
                <p className="text-[10px] text-white/28 mt-1.5">Monthly hires — current month peak</p>
              </div>
            </div>
          </div>

          {/* Bottom row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border p-4" style={{ background: "rgba(255,255,255,0.025)", borderColor: "rgba(255,255,255,0.06)" }}>
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] font-semibold text-white/65 uppercase tracking-wider">Compliance Status</p>
                <Activity className="w-3.5 h-3.5 text-[#fbbf24]" aria-hidden="true" />
              </div>
              <ComplianceStatus />
            </div>

            <div className="rounded-xl border p-4" style={{ background: "rgba(255,255,255,0.025)", borderColor: "rgba(255,255,255,0.06)" }}>
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] font-semibold text-white/65 uppercase tracking-wider">Live Workforce</p>
                <span className="text-[10px] text-white/35">150+ cities</span>
              </div>
              <div className="space-y-2.5">
                <ProgressBar value={82} color="#2E7CF6" label="Field Staff"      sub="2,340 active" />
                <ProgressBar value={67} color="#F7941D" label="Office Staff"     sub="1,890 active" />
                <ProgressBar value={91} color="#2E7CF6" label="Remote Workers"   sub="890 active"   />
                <ProgressBar value={45} color="#2E7CF6" label="Contract Workers" sub="1,120 active" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
