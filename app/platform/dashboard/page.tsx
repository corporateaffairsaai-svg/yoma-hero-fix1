"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  TicketIcon, TrendingUp, Users, DollarSign, Activity,
  AlertTriangle, CheckCircle, Clock, ArrowUpRight, Zap,
  UserCheck, BarChart3,
} from "lucide-react";
import PlatformTopbar from "@/components/platform/shared/PlatformTopbar";
import { MetricCard, StatusBadge, PriorityBadge } from "@/components/platform/shared/ui";
import { YomaAreaChart, YomaBarChart, YomaDonutChart } from "@/components/platform/charts/Charts";
import { MOCK_METRICS, MOCK_TICKETS, MOCK_LEADS } from "@/lib/platform/mock-data";

const ease: [number, number, number, number] = [0.19, 1, 0.22, 1];
function fadeUp(delay = 0) {
  return { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, delay, ease } };
}

const DEPT_PERF = [
  { date: "Sales",       tickets: 8,  resolved: 7  },
  { date: "HR Ops",      tickets: 12, resolved: 10 },
  { date: "Payroll",     tickets: 6,  resolved: 5  },
  { date: "Compliance",  tickets: 4,  resolved: 4  },
  { date: "IT",          tickets: 3,  resolved: 3  },
];

const TICKET_DIST = [
  { name: "Payroll",    value: 35, color: "#266EB6" },
  { name: "PF / ESI",  value: 22, color: "#F18024" },
  { name: "Compliance",value: 18, color: "#4a8fd4"  },
  { name: "Recruitment",value: 15, color: "#d96a12" },
  { name: "Others",    value: 10, color: "#84b8f8"  },
];

export default function PlatformDashboardPage() {
  const recentTickets = useMemo(() => MOCK_TICKETS.slice(0, 5), []);
  const recentLeads   = useMemo(() => MOCK_LEADS.slice(0, 4), []);

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <PlatformTopbar
        title="CEO Dashboard"
        subtitle={`${new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })} · Live`}
      />
      <main className="flex-1 overflow-y-auto p-6 space-y-5">

        {/* KPI row 1 */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {[
            { label: "Open Tickets",       value: MOCK_METRICS.openTickets,   sub: `${MOCK_METRICS.pendingSLA} near SLA`, trend: "up" as const,      trendValue: "+4",   icon: <TicketIcon className="w-4 h-4" />,    accentColor: "#266EB6" },
            { label: "Resolved Today",     value: MOCK_METRICS.resolvedToday, sub: `Avg ${MOCK_METRICS.avgResolutionHours}h`, trend: "up" as const,   trendValue: "+12%", icon: <CheckCircle className="w-4 h-4" />,  accentColor: "#28a745" },
            { label: "Today's Leads",      value: MOCK_METRICS.todayLeads,    sub: `₹${(MOCK_METRICS.revenuePipeline/100000).toFixed(1)}L pipeline`, trend: "up" as const, trendValue: "+3", icon: <TrendingUp className="w-4 h-4" />,   accentColor: "#F18024" },
            { label: "Active Placements",  value: MOCK_METRICS.activePlacements.toLocaleString("en-IN"), sub: `${MOCK_METRICS.payrollAccuracy}% payroll acc`, trend: "up" as const, trendValue: "+87", icon: <Users className="w-4 h-4" />, accentColor: "#266EB6" },
          ].map((m, i) => (
            <motion.div key={m.label} {...fadeUp(i * 0.07)}><MetricCard {...m} /></motion.div>
          ))}
        </div>

        {/* KPI row 2 */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {[
            { label: "Escalations",       value: MOCK_METRICS.escalations,     icon: <AlertTriangle className="w-4 h-4" />, accentColor: "#dc3545", sub: "Requires action",           trend: "up"      as const, trendValue: "+1"    },
            { label: "SLA Compliance",    value: "94.2%",                       icon: <Activity className="w-4 h-4" />,      accentColor: "#28a745", sub: "Last 30 days",              trend: "up"      as const, trendValue: "+1.2%" },
            { label: "Qualified Leads",   value: MOCK_METRICS.qualifiedLeads,   icon: <UserCheck className="w-4 h-4" />,     accentColor: "#F18024", sub: `${MOCK_METRICS.conversionRate}% conversion`, trend: "up" as const, trendValue: "+3.2%" },
            { label: "Revenue Pipeline",  value: `₹${(MOCK_METRICS.revenuePipeline/100000).toFixed(1)}L`, icon: <DollarSign className="w-4 h-4" />, accentColor: "#266EB6", sub: "This month", trend: "up" as const, trendValue: "+18%" },
          ].map((m, i) => (
            <motion.div key={m.label} {...fadeUp(0.28 + i * 0.07)}><MetricCard {...m} /></motion.div>
          ))}
        </div>

        {/* Charts row 1 */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <motion.div {...fadeUp(0.35)} className="xl:col-span-2 rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-bold text-white" style={{ fontFamily: "var(--font-sans)" }}>Ticket & Lead Volume</p>
                <p className="text-[11px] text-white/40 mt-0.5">Last 7 days</p>
              </div>
              <div className="flex items-center gap-4 text-[11px]">
                <span className="flex items-center gap-1.5 text-white/50"><span className="w-2 h-2 rounded-full bg-[#266EB6]" />Tickets</span>
                <span className="flex items-center gap-1.5 text-white/50"><span className="w-2 h-2 rounded-full bg-[#F18024]" />Leads</span>
              </div>
            </div>
            <YomaBarChart
              data={MOCK_METRICS.ticketTrend.map((t, i) => ({ date: t.date, Tickets: t.value, Leads: MOCK_METRICS.leadTrend[i]?.value ?? 0 }))}
              bars={[{ key: "Tickets", color: "#266EB6" }, { key: "Leads", color: "#F18024" }]}
              height={170}
            />
          </motion.div>
          <motion.div {...fadeUp(0.42)} className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <p className="text-sm font-bold text-white mb-1" style={{ fontFamily: "var(--font-sans)" }}>Ticket Distribution</p>
            <p className="text-[11px] text-white/40 mb-3">By category</p>
            <YomaDonutChart data={TICKET_DIST} height={175} innerRadius={48} outerRadius={70} />
          </motion.div>
        </div>

        {/* Charts row 2 */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <motion.div {...fadeUp(0.48)} className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-bold text-white" style={{ fontFamily: "var(--font-sans)" }}>Revenue Pipeline</p>
                <p className="text-[11px] text-white/40 mt-0.5">Daily trend (₹)</p>
              </div>
              <span className="text-[11px] font-semibold text-[#28a745]">↑ 18% vs last week</span>
            </div>
            <YomaAreaChart
              data={MOCK_METRICS.revenueTrend.map((t) => ({ date: t.date, Revenue: Math.round(t.value / 1000) }))}
              dataKey="Revenue" color="#266EB6" height={160}
            />
          </motion.div>
          <motion.div {...fadeUp(0.52)} className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <p className="text-sm font-bold text-white mb-1" style={{ fontFamily: "var(--font-sans)" }}>Department Performance</p>
            <p className="text-[11px] text-white/40 mb-4">Raised vs resolved</p>
            <YomaBarChart data={DEPT_PERF} bars={[{ key: "tickets", label: "Raised", color: "#266EB6" }, { key: "resolved", label: "Resolved", color: "#F18024" }]} height={160} />
          </motion.div>
        </div>

        {/* Recent tickets + leads */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {/* Tickets */}
          <motion.div {...fadeUp(0.56)} className="rounded-xl overflow-hidden" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              <p className="text-sm font-bold text-white" style={{ fontFamily: "var(--font-sans)" }}>Recent Tickets</p>
              <Link href="/platform/tickets" className="text-[11px] text-[#266EB6] hover:text-[#4a8fd4] flex items-center gap-1 transition-colors">
                View all <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="divide-y divide-white/5">
              {recentTickets.map((t) => (
                <div key={t.id} className="flex items-center gap-3 px-5 py-3.5">
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-white/85 truncate">{t.title}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] font-mono text-white/30">{t.id}</span>
                      <span className="text-white/15">·</span>
                      <span className="text-[10px] text-white/30">{t.customerName}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <PriorityBadge priority={t.priority} />
                    <StatusBadge status={t.status} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Leads */}
          <motion.div {...fadeUp(0.60)} className="rounded-xl overflow-hidden" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              <p className="text-sm font-bold text-white" style={{ fontFamily: "var(--font-sans)" }}>Active Leads</p>
              <Link href="/platform/leads" className="text-[11px] text-[#266EB6] hover:text-[#4a8fd4] flex items-center gap-1 transition-colors">
                View all <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="divide-y divide-white/5">
              {recentLeads.map((l) => (
                <div key={l.id} className="px-5 py-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-medium text-white/85 truncate">{l.title}</p>
                      <p className="text-[11px] text-white/35 mt-0.5">{l.companyName} · {l.city}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-[13px] font-bold" style={{ color: "#F18024" }}>
                        {l.estimatedRevenue ? `₹${(l.estimatedRevenue/1000).toFixed(0)}K/mo` : "—"}
                      </p>
                      <p className="text-[10px] text-white/30 mt-0.5">Score: {l.score}/100</p>
                    </div>
                  </div>
                  <div className="mt-2 h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                    <div className="h-full rounded-full transition-all" style={{ width: `${l.score}%`, background: l.score >= 80 ? "#266EB6" : "#F18024" }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Operational KPIs */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {[
            { label: "Payroll Accuracy",       value: `${MOCK_METRICS.payrollAccuracy}%`,    icon: <BarChart3 className="w-4 h-4" />,      accentColor: "#266EB6", trend: "up"      as const, trendValue: "↑0.3%"  },
            { label: "Compliance Score",       value: `${MOCK_METRICS.complianceScore}%`,    icon: <CheckCircle className="w-4 h-4" />,    accentColor: "#28a745", trend: "neutral" as const, trendValue: "Stable"  },
            { label: "Associate Satisfaction", value: `${MOCK_METRICS.associateSatisfaction}/5`, icon: <Zap className="w-4 h-4" />,        accentColor: "#F18024", trend: "up"      as const, trendValue: "+0.2"   },
            { label: "Avg. Resolution Time",   value: `${MOCK_METRICS.avgResolutionHours}h`, icon: <Clock className="w-4 h-4" />,         accentColor: "#266EB6", trend: "down"    as const, trendValue: "-2.1h"  },
          ].map((m, i) => (
            <motion.div key={m.label} {...fadeUp(0.64 + i * 0.06)}><MetricCard {...m} /></motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
