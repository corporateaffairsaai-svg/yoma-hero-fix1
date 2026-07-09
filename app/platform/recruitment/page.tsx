"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  UserCheck, Plus, MapPin, Briefcase, Clock,
  ChevronRight, Users,
} from "lucide-react";
import PlatformTopbar from "@/components/platform/shared/PlatformTopbar";
import { MetricCard } from "@/components/platform/shared/ui";
import { YomaBarChart } from "@/components/platform/charts/Charts";
import { MOCK_REQUISITIONS, MOCK_CANDIDATES, MOCK_RECRUITERS } from "@/lib/platform/mock-data";
import { cn } from "@/lib/utils";

const ease: [number, number, number, number] = [0.19, 1, 0.22, 1];

const STAGE_COLORS: Record<string, string> = {
  Sourcing: "#84b8f8", Shortlisted: "#266EB6", Interview: "#F18024",
  Offer: "#28a745", Joined: "#1e7e34",
};
const PRIORITY_C: Record<string, string> = {
  critical: "#dc3545", high: "#F18024", medium: "#266EB6", low: "#6c757d",
};

const MONTHLY_HIRES = [
  { month: "Aug", offers: 210, hires: 180 }, { month: "Sep", offers: 230, hires: 195 },
  { month: "Oct", offers: 350, hires: 310 }, { month: "Nov", offers: 320, hires: 280 },
  { month: "Dec", offers: 295, hires: 260 }, { month: "Jan", offers: 380, hires: 340 },
];

export default function RecruitmentPage() {
  const [activeTab, setActiveTab] = useState<"reqs" | "candidates" | "recruiters" | "analytics">("reqs");

  const openReqs   = MOCK_REQUISITIONS.length;
  const inPipeline = MOCK_CANDIDATES.length;
  const totalTarget = MOCK_RECRUITERS.reduce((s, r) => s + r.target, 0);
  const totalHires  = MOCK_RECRUITERS.reduce((s, r) => s + r.achieved, 0);

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <PlatformTopbar title="Recruitment" subtitle="Requisitions, pipeline and recruiter performance" />
      <main className="flex-1 overflow-y-auto p-6 space-y-5">

        {/* KPIs */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          <MetricCard label="Open Requisitions" value={openReqs}       trend="up"   trendValue="+3"   icon={<Briefcase className="w-4 h-4" />}  accentColor="#266EB6" sub="Active positions" />
          <MetricCard label="In Pipeline"        value={inPipeline}    trend="up"   trendValue="+12"  icon={<Users className="w-4 h-4" />}      accentColor="#F18024" sub="Across all stages" />
          <MetricCard label="Hires This Month"   value={totalHires}    trend="up"   trendValue="+23%" icon={<UserCheck className="w-4 h-4" />} accentColor="#28a745" sub={`vs ${totalTarget} target`} />
          <MetricCard label="Avg Time to Fill"   value="11 days"       trend="down" trendValue="-2d"  icon={<Clock className="w-4 h-4" />}     accentColor="#266EB6" sub="Industry avg: 14d" />
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-xl w-fit" style={{ background: "rgba(255,255,255,0.04)" }}>
          {(["reqs", "candidates", "recruiters", "analytics"] as const).map((tab) => (
            <button key={tab} type="button" onClick={() => setActiveTab(tab)}
              className={cn("px-4 py-2 rounded-lg text-[13px] font-medium transition-all whitespace-nowrap", activeTab === tab ? "text-white" : "text-white/40 hover:text-white/65")}
              style={activeTab === tab ? { background: "#266EB6" } : {}}>
              {tab === "reqs" ? "Requisitions" : tab === "candidates" ? "Candidates" : tab === "recruiters" ? "Recruiters" : "Analytics"}
            </button>
          ))}
        </div>

        {/* Requisitions */}
        {activeTab === "reqs" && (
          <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
            <div className="flex items-center justify-between px-5 py-3.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)" }}>
              <p className="text-sm font-bold text-white" style={{ fontFamily: "var(--font-sans)" }}>Open Requisitions</p>
              <button type="button" className="flex items-center gap-1.5 h-8 px-3.5 rounded-lg text-[13px] text-white font-medium" style={{ background: "#266EB6" }}>
                <Plus className="w-3.5 h-3.5" />New Req
              </button>
            </div>
            {MOCK_REQUISITIONS.map((req, i) => (
              <motion.div key={req.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: i * 0.04, ease }}
                className="flex items-center gap-4 px-5 py-4 cursor-pointer hover:bg-white/2 transition-colors" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)", background: "rgba(11,20,32,0.80)" }}>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-[13px] font-semibold text-white/85">{req.role}</p>
                    <span className="text-[10px] font-mono text-white/25">{req.id}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-white/40">
                    <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />{req.client}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{req.location}</span>
                    <span>{req.count} position{req.count > 1 ? "s" : ""}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{req.daysOpen}d open</span>
                  </div>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full" style={{ background: `${STAGE_COLORS[req.stage] ?? "#266EB6"}18`, color: STAGE_COLORS[req.stage] ?? "#266EB6", border: `1px solid ${STAGE_COLORS[req.stage] ?? "#266EB6"}35` }}>
                  {req.stage}
                </span>
                <span className="text-[11px] font-bold" style={{ color: PRIORITY_C[req.priority] }}>
                  {req.priority.toUpperCase()}
                </span>
                <ChevronRight className="w-4 h-4 text-white/20" />
              </motion.div>
            ))}
          </div>
        )}

        {/* Candidates */}
        {activeTab === "candidates" && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {MOCK_CANDIDATES.map((c, i) => (
              <motion.div key={c.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: i * 0.07, ease }}
                className="rounded-xl p-5 cursor-pointer hover:border-[rgba(38,110,182,0.4)] transition-all" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0" style={{ background: "#266EB6" }}>{c.name[0]}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-white/90 truncate">{c.name}</p>
                    <p className="text-[11px] text-white/40 truncate">{c.role} · {c.exp}</p>
                  </div>
                  <span className="text-[12px] font-bold shrink-0" style={{ color: "#266EB6" }}>{c.score}%</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1 text-white/40"><MapPin className="w-3 h-3" />{c.location}</span>
                  <span className="font-semibold px-2 py-0.5 rounded-full" style={{ background: `${STAGE_COLORS[c.stage] ?? "#266EB6"}18`, color: STAGE_COLORS[c.stage] ?? "#266EB6" }}>{c.stage}</span>
                </div>
                <p className="text-[10px] text-white/25 mt-2">Applied: {c.appliedDate} · {c.reqId}</p>
              </motion.div>
            ))}
          </div>
        )}

        {/* Recruiters */}
        {activeTab === "recruiters" && (
          <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
            <div className="px-5 py-3.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)" }}>
              <p className="text-sm font-bold text-white" style={{ fontFamily: "var(--font-sans)" }}>Recruiter Performance — January 2025</p>
            </div>
            {MOCK_RECRUITERS.map((rec, i) => {
              const pct = Math.round((rec.achieved / rec.target) * 100);
              return (
                <motion.div key={rec.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: i * 0.06, ease }}
                  className="flex items-center gap-5 px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)", background: "rgba(11,20,32,0.80)" }}>
                  <div className="flex items-center gap-3 w-44 shrink-0">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-[12px] font-bold shrink-0" style={{ background: "#266EB6" }}>{rec.name[0]}</div>
                    <div>
                      <p className="text-[13px] font-semibold text-white/85">{rec.name}</p>
                      <p className="text-[11px] text-white/35">{rec.region} India</p>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-[12px] mb-1.5">
                      <span className="text-white/50">Target: {rec.target}</span>
                      <span className="font-semibold" style={{ color: pct >= 100 ? "#28a745" : "#F18024" }}>{rec.achieved} hires ({pct}%)</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                      <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(pct, 100)}%`, background: pct >= 100 ? "#28a745" : "#266EB6" }} />
                    </div>
                  </div>
                  <div className="flex items-center gap-6 shrink-0">
                    <div className="text-center"><p className="text-[13px] font-bold text-white/75">{rec.pipeline}</p><p className="text-[10px] text-white/30">Pipeline</p></div>
                    <div className="text-center"><p className="text-[13px] font-bold text-white/75">{rec.avgTTF}d</p><p className="text-[10px] text-white/30">Avg TTF</p></div>
                    <div className="text-center"><p className="text-[13px] font-bold" style={{ color: "#F18024" }}>★{rec.satisfaction}</p><p className="text-[10px] text-white/30">CSAT</p></div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Analytics */}
        {activeTab === "analytics" && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <div className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <p className="text-sm font-bold text-white mb-1" style={{ fontFamily: "var(--font-sans)" }}>Monthly Hiring Trend</p>
              <p className="text-[11px] text-white/40 mb-4">Offers extended vs confirmed hires</p>
              <YomaBarChart data={MONTHLY_HIRES} xKey="month" bars={[{ key: "offers", color: "#84b8f8", label: "Offers" }, { key: "hires", color: "#266EB6", label: "Hires" }]} height={180} />
            </div>
            <div className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <p className="text-sm font-bold text-white mb-4" style={{ fontFamily: "var(--font-sans)" }}>Hiring Funnel</p>
              <div className="space-y-2.5">
                {[
                  { label: "Applications", count: 1240, pct: 100, color: "#266EB6" },
                  { label: "Screened",     count: 680,  pct: 55,  color: "#4a8fd4" },
                  { label: "Interviewed",  count: 310,  pct: 25,  color: "#F18024" },
                  { label: "Offered",      count: 94,   pct: 8,   color: "#fbb470" },
                  { label: "Joined",       count: 81,   pct: 7,   color: "#28a745" },
                ].map((stage) => (
                  <div key={stage.label} className="flex items-center gap-3">
                    <span className="text-[11px] text-white/40 w-24 shrink-0">{stage.label}</span>
                    <div className="flex-1 h-5 rounded-sm overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
                      <motion.div className="h-full rounded-sm" style={{ background: stage.color }} initial={{ width: 0 }} animate={{ width: `${stage.pct}%` }} transition={{ duration: 0.8, ease }} />
                    </div>
                    <span className="text-[11px] font-semibold text-white/60 w-10 text-right shrink-0">{stage.count.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
