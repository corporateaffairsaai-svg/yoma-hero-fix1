"use client";

import PlatformTopbar from "@/components/platform/shared/PlatformTopbar";
import { MetricCard } from "@/components/platform/shared/ui";
import { YomaBarChart, YomaDonutChart } from "@/components/platform/charts/Charts";
import { TrendingUp, DollarSign, Target, Users } from "lucide-react";

const WEEKLY_LEADS = [
  { day: "Mon", new: 4, qualified: 3, won: 1 },
  { day: "Tue", new: 7, qualified: 5, won: 2 },
  { day: "Wed", new: 5, qualified: 4, won: 1 },
  { day: "Thu", new: 9, qualified: 7, won: 3 },
  { day: "Fri", new: 8, qualified: 6, won: 2 },
  { day: "Sat", new: 3, qualified: 2, won: 1 },
  { day: "Sun", new: 2, qualified: 1, won: 0 },
];

const INDUSTRY_MIX = [
  { name: "E-Commerce",  value: 28, color: "#266EB6" },
  { name: "Banking",     value: 22, color: "#F18024" },
  { name: "IT/Tech",     value: 18, color: "#4a8fd4" },
  { name: "Logistics",   value: 16, color: "#d96a12" },
  { name: "Healthcare",  value: 10, color: "#84b8f8" },
  { name: "Others",      value: 6,  color: "#58585A"  },
];

export default function SalesAnalyticsPage() {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <PlatformTopbar title="Sales Analytics" subtitle="Lead pipeline and revenue performance" />
      <main className="flex-1 overflow-y-auto p-6 space-y-5">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard label="New Leads (Week)" value="38" trend="up" trendValue="+12%" icon={<TrendingUp className="w-4 h-4" />} accentColor="#266EB6" />
          <MetricCard label="Won Deals"        value="10" trend="up" trendValue="+3" icon={<Target className="w-4 h-4" />} accentColor="#F18024" />
          <MetricCard label="Revenue Closed"   value="₹48L" trend="up" trendValue="+22%" icon={<DollarSign className="w-4 h-4" />} accentColor="#28a745" />
          <MetricCard label="Active Prospects" value="34" icon={<Users className="w-4 h-4" />} accentColor="#266EB6" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <div className="xl:col-span-2 rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <p className="text-sm font-semibold text-white mb-1" style={{ fontFamily: "var(--font-sans)" }}>Weekly Lead Flow</p>
            <p className="text-[11px] text-white/40 mb-4">New, qualified and won leads</p>
            <YomaBarChart data={WEEKLY_LEADS} xKey="day" bars={[{ key: "new", color: "#84b8f8", label: "New" }, { key: "qualified", color: "#266EB6", label: "Qualified" }, { key: "won", color: "#F18024", label: "Won" }]} height={180} />
          </div>
          <div className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <p className="text-sm font-semibold text-white mb-1" style={{ fontFamily: "var(--font-sans)" }}>Industry Mix</p>
            <p className="text-[11px] text-white/40 mb-2">Lead distribution %</p>
            <YomaDonutChart data={INDUSTRY_MIX} height={195} innerRadius={50} outerRadius={76} />
          </div>
        </div>

        <div className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <p className="text-sm font-semibold text-white mb-4" style={{ fontFamily: "var(--font-sans)" }}>Sales Team Performance</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: "Suresh Mehta",  region: "North", leads: 14, won: 4, revenue: "₹18L" },
              { name: "Kavita Roy",    region: "West",  leads: 12, won: 3, revenue: "₹15L" },
              { name: "Ramesh Kumar",  region: "South", leads: 10, won: 3, revenue: "₹14L" },
            ].map((rep) => (
              <div key={rep.name} className="rounded-lg p-4" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[11px] font-bold" style={{ background: "#266EB6" }}>
                    {rep.name[0]}
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-white/85">{rep.name}</p>
                    <p className="text-[10px] text-white/35">{rep.region} India</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div><p className="text-[15px] font-bold text-white">{rep.leads}</p><p className="text-[10px] text-white/35">Leads</p></div>
                  <div><p className="text-[15px] font-bold" style={{ color: "#F18024" }}>{rep.won}</p><p className="text-[10px] text-white/35">Won</p></div>
                  <div><p className="text-[15px] font-bold" style={{ color: "#28a745" }}>{rep.revenue}</p><p className="text-[10px] text-white/35">Revenue</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}
