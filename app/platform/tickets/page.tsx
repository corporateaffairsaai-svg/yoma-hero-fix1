"use client";

import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Plus, Clock, AlertTriangle, ChevronRight,
  RefreshCw, TicketIcon, X, Zap,
} from "lucide-react";
import PlatformTopbar from "@/components/platform/shared/PlatformTopbar";
import { StatusBadge, PriorityBadge, EscalationBadge, EmptyState } from "@/components/platform/shared/ui";
import { MOCK_TICKETS } from "@/lib/platform/mock-data";
import type { Ticket, TicketStatus, TicketPriority } from "@/types/platform";
import { cn } from "@/lib/utils";

const ease: [number, number, number, number] = [0.19, 1, 0.22, 1];

// ─── SLA countdown chip ───────────────────────────────────────────────────────
function SLAChip({ deadline, breached }: { deadline: string; breached: boolean }) {
  const now  = new Date();
  const diff = new Date(deadline).getTime() - now.getTime();
  if (diff <= 0 || breached) {
    return <span className="flex items-center gap-1 text-[11px] font-semibold text-[#dc3545]"><AlertTriangle className="w-3 h-3" />Breached</span>;
  }
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const warning = h < 4;
  return (
    <span className={cn("flex items-center gap-1 text-[11px] font-semibold", warning ? "text-[#F18024]" : "text-white/40")}>
      <Clock className="w-3 h-3" />{h}h {m}m
    </span>
  );
}

const STATUS_TABS: { key: TicketStatus | "all"; label: string }[] = [
  { key: "all",         label: "All"         },
  { key: "open",        label: "Open"        },
  { key: "in_progress", label: "In Progress" },
  { key: "pending",     label: "Pending"     },
  { key: "escalated",   label: "Escalated"   },
  { key: "resolved",    label: "Resolved"    },
  { key: "closed",      label: "Closed"      },
];

const DEPT_LABEL: Record<string, string> = {
  payroll_team: "Payroll", hr_operations: "HR Ops", compliance_team: "Compliance",
  enterprise_sales: "Sales", talent_acquisition: "Talent", customer_success: "CX",
  legal: "Legal", finance: "Finance", it: "IT", procurement: "Procurement",
};

// ─── New Ticket Modal ─────────────────────────────────────────────────────────
function NewTicketModal({ onClose, onCreated }: { onClose: () => void; onCreated: (t: Ticket) => void }) {
  const [form, setForm] = useState({ title: "", description: "", customerName: "", customerEmail: "", customerPhone: "", companyName: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handle = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.description || !form.customerEmail) { setError("Description and email are required"); return; }
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");
      onCreated(data.data as Ticket);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create ticket");
    } finally {
      setLoading(false);
    }
  };

  const inputCls = "w-full h-9 px-3.5 rounded-lg text-[13px] text-white placeholder:text-white/25 focus:outline-none focus:ring-1 focus:ring-[#266EB6]";
  const inputStyle = { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)" };

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.7)" }} onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.2, ease }}
        className="w-full max-w-lg rounded-2xl p-6 space-y-5"
        style={{ background: "#0a1628", border: "1px solid rgba(255,255,255,0.12)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-base font-bold text-white" style={{ fontFamily: "var(--font-sans)" }}>Create New Ticket</p>
            <p className="text-[11px] text-white/40 mt-0.5">AI will auto-classify and assign</p>
          </div>
          <button type="button" onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/8 transition-colors"><X className="w-4 h-4" /></button>
        </div>

        <form onSubmit={submit} className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] text-white/45 block mb-1.5">Customer Name</label>
              <input value={form.customerName} onChange={handle("customerName")} placeholder="Rajesh Kumar" className={inputCls} style={inputStyle} />
            </div>
            <div>
              <label className="text-[11px] text-white/45 block mb-1.5">Company</label>
              <input value={form.companyName} onChange={handle("companyName")} placeholder="Reliance Retail" className={inputCls} style={inputStyle} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] text-white/45 block mb-1.5">Email *</label>
              <input type="email" value={form.customerEmail} onChange={handle("customerEmail")} placeholder="email@company.com" className={inputCls} style={inputStyle} required />
            </div>
            <div>
              <label className="text-[11px] text-white/45 block mb-1.5">Phone</label>
              <input value={form.customerPhone} onChange={handle("customerPhone")} placeholder="+91-98765-43210" className={inputCls} style={inputStyle} />
            </div>
          </div>
          <div>
            <label className="text-[11px] text-white/45 block mb-1.5">Subject</label>
            <input value={form.title} onChange={handle("title")} placeholder="Brief summary of the issue" className={inputCls} style={inputStyle} />
          </div>
          <div>
            <label className="text-[11px] text-white/45 block mb-1.5">Description * <span className="text-[#266EB6]">(AI will classify)</span></label>
            <textarea value={form.description} onChange={handle("description")} placeholder="Describe the issue in detail — AI will auto-detect intent, assign department and set priority..." rows={4} className="w-full px-3.5 py-2.5 rounded-lg text-[13px] text-white placeholder:text-white/25 focus:outline-none focus:ring-1 focus:ring-[#266EB6] resize-none" style={inputStyle} required />
          </div>

          {error && <p className="text-[12px] text-[#dc3545]">{error}</p>}

          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose} className="flex-1 h-9 rounded-lg text-[13px] text-white/55 transition-colors hover:text-white" style={{ border: "1px solid rgba(255,255,255,0.10)" }}>Cancel</button>
            <button type="submit" disabled={loading} className="flex-1 h-9 rounded-lg text-[13px] font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-60 transition-opacity" style={{ background: "#266EB6" }}>
              {loading ? <><RefreshCw className="w-3.5 h-3.5 animate-spin" />Creating...</> : <><Zap className="w-3.5 h-3.5" />Create with AI</>}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>(MOCK_TICKETS);
  const [search, setSearch]     = useState("");
  const [statusTab, setStatusTab] = useState<TicketStatus | "all">("all");
  const [priority, setPriority]   = useState<TicketPriority | "all">("all");
  const [showNew, setShowNew]     = useState(false);

  const filtered = useMemo(() =>
    tickets.filter((t) => {
      if (statusTab !== "all" && t.status !== statusTab) return false;
      if (priority !== "all" && t.priority !== priority) return false;
      if (search) {
        const q = search.toLowerCase();
        return t.title.toLowerCase().includes(q) || t.id.toLowerCase().includes(q) || t.customerName.toLowerCase().includes(q) || (t.companyName ?? "").toLowerCase().includes(q);
      }
      return true;
    }), [tickets, search, statusTab, priority]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: tickets.length };
    tickets.forEach((t) => { c[t.status] = (c[t.status] ?? 0) + 1; });
    return c;
  }, [tickets]);

  const onCreated = useCallback((t: Ticket) => setTickets((prev) => [t, ...prev]), []);

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <PlatformTopbar title="Ticket Management" subtitle="AI-classified support tickets with SLA tracking" />
      <main className="flex-1 overflow-y-auto">

        {/* Toolbar */}
        <div className="flex items-center justify-between px-6 py-4 gap-3 flex-wrap" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="relative flex items-center flex-1 min-w-[180px] max-w-sm">
            <Search className="absolute left-3 w-3.5 h-3.5 text-white/35 pointer-events-none" />
            <input type="search" placeholder="Search tickets, customers..." value={search} onChange={(e) => setSearch(e.target.value)} className="h-9 pl-9 pr-4 rounded-lg text-[13px] text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#266EB6] w-full" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)" }} />
          </div>
          <div className="flex items-center gap-2">
            <select value={priority} onChange={(e) => setPriority(e.target.value as TicketPriority | "all")} className="h-9 px-3 rounded-lg text-[13px] text-white/75 focus:outline-none focus:ring-1 focus:ring-[#266EB6]" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)" }}>
              <option value="all">All Priorities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <button type="button" onClick={() => setShowNew(true)} className="flex items-center gap-1.5 h-9 px-4 rounded-lg text-[13px] text-white font-semibold transition-opacity hover:opacity-90" style={{ background: "#266EB6" }}>
              <Plus className="w-4 h-4" />New Ticket
            </button>
          </div>
        </div>

        {/* Status tabs */}
        <div className="flex items-center gap-1 px-6 py-2.5 overflow-x-auto" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          {STATUS_TABS.map((tab) => {
            const active = statusTab === tab.key;
            return (
              <button key={tab.key} type="button" onClick={() => setStatusTab(tab.key)}
                className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium whitespace-nowrap transition-all duration-150 border", active ? "text-[#84b8f8]" : "text-white/40 border-transparent hover:text-white/65")}
                style={active ? { background: "rgba(38,110,182,0.18)", borderColor: "rgba(38,110,182,0.40)" } : {}}
              >
                {tab.label}
                <span className="text-[11px] px-1.5 py-0.5 rounded-full" style={{ background: active ? "rgba(38,110,182,0.30)" : "rgba(255,255,255,0.07)", color: active ? "#84b8f8" : "rgba(255,255,255,0.35)" }}>
                  {counts[tab.key] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <EmptyState icon={<TicketIcon className="w-6 h-6" />} title="No tickets found" description="Try adjusting your search or filters." />
        ) : (
          <div className="px-6 py-4">
            <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="grid items-center px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-white/30" style={{ gridTemplateColumns: "170px 1fr 100px 90px 90px 100px 32px", background: "rgba(255,255,255,0.025)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                <span>Ticket ID</span><span>Subject</span><span>Dept</span><span>Priority</span><span>Status</span><span>SLA</span><span></span>
              </div>
              {filtered.map((ticket, i) => (
                <motion.a
                  key={ticket.id}
                  href={`/platform/tickets/${ticket.id}`}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.03, ease }}
                  className="grid items-center px-4 py-3.5 group cursor-pointer transition-all duration-150 hover:bg-white/2"
                  style={{ gridTemplateColumns: "170px 1fr 100px 90px 90px 100px 32px", borderBottom: "1px solid rgba(255,255,255,0.04)" }}
                >
                  <div>
                    <p className="text-[12px] font-mono text-[#84b8f8]">{ticket.id}</p>
                    {ticket.slaBreached && <span className="text-[10px] text-[#dc3545] font-semibold">⚠ SLA Breach</span>}
                    {ticket.escalationLevel > 0 && <EscalationBadge level={ticket.escalationLevel} className="mt-0.5" />}
                  </div>
                  <div className="min-w-0 pr-4">
                    <p className="text-[13px] text-white/85 font-medium truncate">{ticket.title}</p>
                    <p className="text-[11px] text-white/35 mt-0.5 truncate">{ticket.customerName}{ticket.companyName ? ` · ${ticket.companyName}` : ""}</p>
                  </div>
                  <span className="text-[11px] text-white/45 px-2 py-0.5 rounded" style={{ background: "rgba(255,255,255,0.06)" }}>
                    {DEPT_LABEL[ticket.department] ?? ticket.department}
                  </span>
                  <PriorityBadge priority={ticket.priority} />
                  <StatusBadge status={ticket.status} />
                  <SLAChip deadline={ticket.slaDeadline} breached={ticket.slaBreached} />
                  <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-[#266EB6] transition-colors" />
                </motion.a>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* New ticket modal */}
      <AnimatePresence>
        {showNew && <NewTicketModal onClose={() => setShowNew(false)} onCreated={onCreated} />}
      </AnimatePresence>
    </div>
  );
}
