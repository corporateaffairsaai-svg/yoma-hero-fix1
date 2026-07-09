"use client";

import PlatformTopbar from "@/components/platform/shared/PlatformTopbar";
import { MetricCard } from "@/components/platform/shared/ui";
import { YomaAreaChart, YomaBarChart } from "@/components/platform/charts/Charts";
import { Users, UserCheck, Clock, Award } from "lucide-react";

const MONTHLY_HIRES = [
  { month: "Jul", hires: 180, offers: 210 },
  { month: "Aug", hires: 220, offers: 260 },
  { month: "Sep", hires: 195, offers: 230 },
  { month: "Oct", hires: 310, offers: 350 },
  { month: "Nov", hires: 280, offers: 320 },
  { month: "Dec", hires: 260, offers: 295 },
  { month: "Jan", hires: 340, offers: 380 },
];

export default function HRAnalyticsPage() {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <PlatformTopbar title="HR Analytics" subtitle="Hiring pipeline, placements and workforce data" />
      <main className="flex-1 overflow-y-auto p-6 space-y-5">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard label="Hires This Month" value="340" trend="up" trendValue="+23%" icon={<UserCheck className="w-4 h-4" />} accentColor="#266EB6" />
          <MetricCard label="Active Placements" value="2,847" trend="up" trendValue="+87" icon={<Users className="w-4 h-4" />} accentColor="#F18024" />
          <MetricCard label="Time to Fill" value="11 days" trend="down" trendValue="-2d" icon={<Clock className="w-4 h-4" />} accentColor="#28a745" />
          <MetricCard label="Offer Acceptance" value="84%" trend="up" trendValue="+3%" icon={<Award className="w-4 h-4" />} accentColor="#266EB6" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <div className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <p className="text-sm font-semibold text-white mb-1" style={{ fontFamily: "var(--font-sans)" }}>Monthly Hiring Trend</p>
            <p className="text-[11px] text-white/40 mb-4">Offers extended vs hires confirmed</p>
            <YomaBarChart data={MONTHLY_HIRES} xKey="month" bars={[{ key: "offers", color: "#84b8f8", label: "Offers" }, { key: "hires", color: "#266EB6", label: "Hires" }]} height={180} />
          </div>

          <div className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <p className="text-sm font-semibold text-white mb-1" style={{ fontFamily: "var(--font-sans)" }}>Recruiter Performance</p>
            <p className="text-[11px] text-white/40 mb-4">This month</p>
            <div className="space-y-3">
              {[
                { name: "Ankita Sharma",  hires: 52, target: 50, pct: 104 },
                { name: "Vivek Nair",     hires: 47, target: 50, pct: 94  },
                { name: "Priti Desai",    hires: 43, target: 45, pct: 96  },
                { name: "Sunil Rao",      hires: 38, target: 40, pct: 95  },
              ].map((r) => (
                <div key={r.name} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0" style={{ background: "#266EB6" }}>{r.name[0]}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between text-[12px] mb-1">
                      <span className="text-white/75">{r.name}</span>
                      <span className="font-semibold" style={{ color: r.pct >= 100 ? "#28a745" : "#F18024" }}>{r.hires}/{r.target}</span>
                    </div>
                    <div className="h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.08)" }}>
                      <div className="h-full rounded-full" style={{ width: `${Math.min(r.pct, 100)}%`, background: r.pct >= 100 ? "#28a745" : "#266EB6" }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <p className="text-sm font-semibold text-white mb-4" style={{ fontFamily: "var(--font-sans)" }}>Open Positions by Department</p>
          <YomaAreaChart
            data={[
              { dept: "Sales",  open: 8 }, { dept: "Ops", open: 14 }, { dept: "Tech", open: 6 },
              { dept: "HR", open: 3 }, { dept: "Finance", open: 4 }, { dept: "Warehouse", open: 22 },
            ]}
            dataKey="open" xKey="dept" color="#F18024" height={140}
          />
        </div>

      </main>
    </div>
  );
}
