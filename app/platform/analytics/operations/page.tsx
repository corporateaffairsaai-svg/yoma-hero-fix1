"use client";

import PlatformTopbar from "@/components/platform/shared/PlatformTopbar";
import { MetricCard } from "@/components/platform/shared/ui";
import { YomaBarChart } from "@/components/platform/charts/Charts";
import { TicketIcon, Clock, Activity, CheckCircle } from "lucide-react";
import { MOCK_METRICS } from "@/lib/platform/mock-data";

const SLA_WEEKLY = [
  { day: "Mon", met: 11, breached: 1 }, { day: "Tue", met: 17, breached: 1 },
  { day: "Wed", met: 14, breached: 1 }, { day: "Thu", met: 21, breached: 1 },
  { day: "Fri", met: 18, breached: 1 }, { day: "Sat", met: 8, breached: 0 },
  { day: "Sun", met: 5, breached: 0 },
];

export default function OperationsAnalyticsPage() {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <PlatformTopbar title="Operations Analytics" subtitle="Ticket SLA, agent performance and escalations" />
      <main className="flex-1 overflow-y-auto p-6 space-y-5">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard label="Open Tickets"       value={MOCK_METRICS.openTickets}   icon={<TicketIcon className="w-4 h-4" />}   accentColor="#266EB6" />
          <MetricCard label="Avg Resolution"     value={`${MOCK_METRICS.avgResolutionHours}h`} trend="down" trendValue="-2h" icon={<Clock className="w-4 h-4" />} accentColor="#28a745" />
          <MetricCard label="SLA %"              value="94.2%"                       trend="up" trendValue="+1.2%" icon={<Activity className="w-4 h-4" />}    accentColor="#F18024" />
          <MetricCard label="Resolved Today"     value={MOCK_METRICS.resolvedToday} trend="up" trendValue="+5" icon={<CheckCircle className="w-4 h-4" />} accentColor="#28a745" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <div className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <p className="text-sm font-semibold text-white mb-1" style={{ fontFamily: "var(--font-sans)" }}>SLA Performance</p>
            <p className="text-[11px] text-white/40 mb-4">Met vs breached this week</p>
            <YomaBarChart data={SLA_WEEKLY} xKey="day" bars={[{ key: "met", color: "#266EB6", label: "Met" }, { key: "breached", color: "#dc3545", label: "Breached" }]} height={170} />
          </div>

          <div className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <p className="text-sm font-semibold text-white mb-4" style={{ fontFamily: "var(--font-sans)" }}>Agent Performance</p>
            <div className="space-y-3">
              {[
                { name: "Priya Sharma",  resolved: 38, avg: "18h", csat: 4.8 },
                { name: "Vikram Patel",  resolved: 32, avg: "21h", csat: 4.6 },
                { name: "Deepak Nair",   resolved: 28, avg: "24h", csat: 4.5 },
                { name: "Meera Iyer",    resolved: 25, avg: "19h", csat: 4.7 },
              ].map((a) => (
                <div key={a.name} className="flex items-center gap-3 px-4 py-2.5 rounded-lg" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0" style={{ background: "#266EB6" }}>{a.name[0]}</div>
                  <span className="flex-1 text-[13px] text-white/75">{a.name}</span>
                  <span className="text-[12px] font-semibold text-white/60">{a.resolved} resolved</span>
                  <span className="text-[11px] text-[#F18024]">{a.avg}</span>
                  <span className="text-[11px] text-[#28a745]">★{a.csat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
