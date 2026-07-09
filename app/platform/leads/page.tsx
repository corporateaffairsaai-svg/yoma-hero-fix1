"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp, Plus, Search, Building2, MapPin,
  ArrowUpRight, DollarSign, Star, X, Zap, BarChart3,
} from "lucide-react";
import PlatformTopbar from "@/components/platform/shared/PlatformTopbar";
import { EmptyState } from "@/components/platform/shared/ui";
import { YomaDonutChart } from "@/components/platform/charts/Charts";
import { MOCK_LEADS, MOCK_METRICS } from "@/lib/platform/mock-data";
import type { Lead, LeadStatus } from "@/types/platform";
import { cn } from "@/lib/utils";

const ease: [number, number, number, number] = [0.19, 1, 0.22, 1];

const STAGES: { key: LeadStatus; label: string; color: string }[] = [
  { key: "new",         label: "New",           color: "#84b8f8" },
  { key: "qualified",   label: "Qualified",     color: "#266EB6" },
  { key: "contacted",   label: "Contacted",     color: "#F18024" },
  { key: "proposal",    label: "Proposal",      color: "#fbb470" },
  { key: "negotiation", label: "Negotiation",   color: "#28a745" },
  { key: "won",         label: "Won",           color: "#1e7e34" },
  { key: "lost",        label: "Lost",          color: "#dc3545" },
];

const SERVICE_DIST = [
  { name: "Managed Staffing",value: 38, color: "#266EB6" },
  { name: "IT Staffing",     value: 22, color: "#F18024" },
  { name: "Payroll",         value: 16, color: "#4a8fd4" },
  { name: "BPO",             value: 14, color: "#d96a12" },
  { name: "Others",          value: 10, color: "#84b8f8" },
];

// ─── New Lead Modal ───────────────────────────────────────────────────────────
function NewLeadModal({ onClose, onCreated }: { onClose: () => void; onCreated: (l: Lead) => void }) {
  const [form, setForm] = useState({ message: "", contactName: "", contactEmail: "", contactPhone: "", companyName: "", city: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const h = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const inputStyle = { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)" };
  const inputCls = "w-full h-9 px-3.5 rounded-lg text-[13px] text-white placeholder:text-white/25 focus:outline-none focus:ring-1 focus:ring-[#266EB6]";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.companyName) { setError("Company name is required"); return; }
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");
      onCreated(data.data as Lead);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed");
    } finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.7)" }} onClick={onClose}>
      <motion.div initial={{ opacity: 0, scale: 0.96, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 12 }} transition={{ duration: 0.2, ease }}
        className="w-full max-w-lg rounded-2xl p-6 space-y-4" style={{ background: "#0a1628", border: "1px solid rgba(255,255,255,0.12)" }} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-base font-bold text-white" style={{ fontFamily: "var(--font-sans)" }}>New Business Lead</p>
            <p className="text-[11px] text-white/40 mt-0.5">AI will score and assign automatically</p>
          </div>
          <button type="button" onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/8 transition-colors"><X className="w-4 h-4" /></button>
        </div>
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label className="text-[11px] text-white/45 block mb-1.5">Enquiry Message <span className="text-[#266EB6]">(AI scores this)</span></label>
            <textarea value={form.message} onChange={h("message")} placeholder="We need 50 warehouse staff in Delhi for our new fulfillment center..." rows={3} className="w-full px-3.5 py-2.5 rounded-lg text-[13px] text-white placeholder:text-white/25 focus:outline-none focus:ring-1 focus:ring-[#266EB6] resize-none" style={inputStyle} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-[11px] text-white/45 block mb-1.5">Contact Name</label><input value={form.contactName} onChange={h("contactName")} placeholder="Anil Sharma" className={inputCls} style={inputStyle} /></div>
            <div><label className="text-[11px] text-white/45 block mb-1.5">Company *</label><input value={form.companyName} onChange={h("companyName")} placeholder="ABC Corp Ltd" className={inputCls} style={inputStyle} required /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-[11px] text-white/45 block mb-1.5">Email</label><input type="email" value={form.contactEmail} onChange={h("contactEmail")} placeholder="anil@abccorp.com" className={inputCls} style={inputStyle} /></div>
            <div><label className="text-[11px] text-white/45 block mb-1.5">City</label><input value={form.city} onChange={h("city")} placeholder="Mumbai" className={inputCls} style={inputStyle} /></div>
          </div>
          {error && <p className="text-[12px] text-[#dc3545]">{error}</p>}
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose} className="flex-1 h-9 rounded-lg text-[13px] text-white/55 transition-colors hover:text-white" style={{ border: "1px solid rgba(255,255,255,0.10)" }}>Cancel</button>
            <button type="submit" disabled={loading} className="flex-1 h-9 rounded-lg text-[13px] font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-60" style={{ background: "#266EB6" }}>
              {loading ? "Creating..." : <><Zap className="w-3.5 h-3.5" />Score & Create</>}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

// ─── Lead card ────────────────────────────────────────────────────────────────
function LeadCard({ lead, index }: { lead: Lead; index: number }) {
  const stage = STAGES.find((s) => s.key === lead.status);
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: index * 0.05, ease }}
      className="group rounded-xl p-4 cursor-pointer transition-all duration-200 hover:-translate-y-0.5"
      style={{ background: "rgba(11,20,32,0.90)", border: "1px solid rgba(255,255,255,0.07)" }}>
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="text-[13px] font-semibold text-white/90 leading-snug flex-1" style={{ fontFamily: "var(--font-sans)" }}>{lead.title}</h3>
        <ArrowUpRight className="w-3.5 h-3.5 text-white/20 group-hover:text-[#266EB6] shrink-0 transition-colors" />
      </div>
      <div className="space-y-1.5 mb-3">
        <div className="flex items-center gap-1.5 text-[12px] text-white/50"><Building2 className="w-3 h-3 shrink-0" /><span className="truncate">{lead.companyName}</span></div>
        {lead.city && <div className="flex items-center gap-1.5 text-[12px] text-white/40"><MapPin className="w-3 h-3 shrink-0" /><span>{lead.city}</span></div>}
      </div>
      <div className="flex items-center gap-2 mb-3">
        <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium text-[#84b8f8]" style={{ background: "rgba(38,110,182,0.15)" }}>{lead.service}</span>
        {lead.hiringVolume && <span className="text-[11px] text-white/35">{lead.hiringVolume} heads</span>}
      </div>
      <div className="flex items-center justify-between mb-2.5">
        {lead.estimatedRevenue && (
          <span className="text-[13px] font-bold" style={{ color: "#F18024" }}>₹{(lead.estimatedRevenue/1000).toFixed(0)}K/mo</span>
        )}
        {stage && (
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full" style={{ background: `${stage.color}18`, color: stage.color, border: `1px solid ${stage.color}35` }}>{stage.label}</span>
        )}
      </div>
      <div className="flex items-center gap-2">
        <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
          <div className="h-full rounded-full" style={{ width: `${lead.score}%`, background: lead.score >= 80 ? "#266EB6" : "#F18024" }} />
        </div>
        <span className="text-[11px] font-bold shrink-0" style={{ color: lead.score >= 80 ? "#266EB6" : "#F18024" }}>{lead.score}</span>
      </div>
      {lead.ownerName && <p className="mt-2 text-[10px] text-white/25">{lead.ownerName} · {lead.region}</p>}
    </motion.div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>(MOCK_LEADS);
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState<LeadStatus | "all">("all");
  const [showNew, setShowNew] = useState(false);
  const [activeTab, setActiveTab] = useState<"pipeline" | "analytics">("pipeline");

  const filtered = useMemo(() => leads.filter((l) => {
    if (stageFilter !== "all" && l.status !== stageFilter) return false;
    if (search) { const q = search.toLowerCase(); return l.title.toLowerCase().includes(q) || l.companyName.toLowerCase().includes(q); }
    return true;
  }), [leads, search, stageFilter]);

  const totalRevenue = leads.reduce((s, l) => s + (l.estimatedRevenue ?? 0), 0);
  const avgScore = leads.length ? Math.round(leads.reduce((s, l) => s + l.score, 0) / leads.length) : 0;
  const stageCount = (key: LeadStatus) => leads.filter((l) => l.status === key).length;

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <PlatformTopbar title="CRM — Lead Pipeline" subtitle="AI-scored business opportunities and revenue tracking" />
      <main className="flex-1 overflow-y-auto p-6 space-y-5">

        {/* KPI strip */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {[
            { label: "Total Leads",       v: leads.length,                            c: "#266EB6", icon: <TrendingUp className="w-4 h-4" /> },
            { label: "Revenue Pipeline",  v: `₹${(totalRevenue/100000).toFixed(1)}L`, c: "#F18024", icon: <DollarSign className="w-4 h-4" /> },
            { label: "Avg Lead Score",    v: `${avgScore}/100`,                       c: "#266EB6", icon: <Star className="w-4 h-4" />      },
            { label: "Conversion Rate",   v: `${MOCK_METRICS.conversionRate}%`,       c: "#28a745", icon: <BarChart3 className="w-4 h-4" /> },
          ].map((m) => (
            <div key={m.label} className="rounded-xl p-4" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="flex items-center justify-between mb-2">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg" style={{ background: `${m.c}18` }}><span style={{ color: m.c }}>{m.icon}</span></span>
              </div>
              <p className="text-xl font-bold" style={{ color: m.c, fontFamily: "var(--font-sans)" }}>{m.v}</p>
              <p className="text-[12px] text-white/40 mt-0.5">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex gap-1 p-1 rounded-xl" style={{ background: "rgba(255,255,255,0.04)" }}>
            {(["pipeline", "analytics"] as const).map((tab) => (
              <button key={tab} type="button" onClick={() => setActiveTab(tab)}
                className={cn("px-5 py-2 rounded-lg text-[13px] font-medium capitalize transition-all", activeTab === tab ? "text-white" : "text-white/40 hover:text-white/65")}
                style={activeTab === tab ? { background: "#266EB6" } : {}}>
                {tab}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/35 pointer-events-none" />
              <input type="search" placeholder="Search leads..." value={search} onChange={(e) => setSearch(e.target.value)} className="h-9 pl-9 pr-4 rounded-lg text-[13px] text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#266EB6] w-48" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)" }} />
            </div>
            <button type="button" onClick={() => setShowNew(true)} className="flex items-center gap-1.5 h-9 px-4 rounded-lg text-[13px] text-white font-semibold" style={{ background: "#266EB6" }}>
              <Plus className="w-4 h-4" />New Lead
            </button>
          </div>
        </div>

        {activeTab === "pipeline" && (
          <>
            {/* Stage chips */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              <button type="button" onClick={() => setStageFilter("all")} className={cn("shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all border", stageFilter === "all" ? "text-white border-[rgba(38,110,182,0.5)] bg-[rgba(38,110,182,0.15)]" : "text-white/40 border-[rgba(255,255,255,0.07)] hover:text-white/65")}>
                All <span className="text-[11px] px-1.5 py-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.08)" }}>{leads.length}</span>
              </button>
              {STAGES.map((s) => (
                <button key={s.key} type="button" onClick={() => setStageFilter(stageFilter === s.key ? "all" : s.key)}
                  className={cn("shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all border", stageFilter === s.key ? "text-white" : "text-white/40 border-[rgba(255,255,255,0.07)] hover:text-white/65")}
                  style={stageFilter === s.key ? { background: `${s.color}20`, borderColor: `${s.color}45`, color: s.color } : {}}>
                  <span className="w-2 h-2 rounded-full" style={{ background: s.color }} />
                  {s.label} <span className="text-[11px] px-1.5 py-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.08)" }}>{stageCount(s.key)}</span>
                </button>
              ))}
            </div>

            {filtered.length === 0 ? (
              <EmptyState icon={<TrendingUp className="w-6 h-6" />} title="No leads found" description="Try adjusting your filters or create a new lead." />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filtered.map((lead, i) => <LeadCard key={lead.id} lead={lead} index={i} />)}
              </div>
            )}
          </>
        )}

        {activeTab === "analytics" && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <div className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <p className="text-sm font-bold text-white mb-1" style={{ fontFamily: "var(--font-sans)" }}>Service Mix</p>
              <p className="text-[11px] text-white/40 mb-3">Revenue distribution</p>
              <YomaDonutChart data={SERVICE_DIST} height={200} innerRadius={55} outerRadius={80} />
            </div>
            <div className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <p className="text-sm font-bold text-white mb-4" style={{ fontFamily: "var(--font-sans)" }}>Pipeline by Stage</p>
              <div className="space-y-3">
                {STAGES.filter((s) => stageCount(s.key) > 0).map((s) => {
                  const cnt = stageCount(s.key);
                  const pct = Math.round((cnt / leads.length) * 100);
                  return (
                    <div key={s.key}>
                      <div className="flex justify-between text-[12px] mb-1">
                        <span className="text-white/55">{s.label}</span>
                        <span className="font-semibold" style={{ color: s.color }}>{cnt} leads ({pct}%)</span>
                      </div>
                      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: s.color }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </main>

      <AnimatePresence>
        {showNew && <NewLeadModal onClose={() => setShowNew(false)} onCreated={(l) => setLeads((prev) => [l, ...prev])} />}
      </AnimatePresence>
    </div>
  );
}
