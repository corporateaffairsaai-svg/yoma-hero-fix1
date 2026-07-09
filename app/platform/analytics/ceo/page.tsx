"use client";

import PlatformTopbar from "@/components/platform/shared/PlatformTopbar";
import { MetricCard } from "@/components/platform/shared/ui";
import { YomaAreaChart, YomaBarChart, YomaDonutChart } from "@/components/platform/charts/Charts";
import { DollarSign, Users, TicketIcon, TrendingUp, Activity, Target, BarChart3, CheckCircle } from "lucide-react";
import { MOCK_METRICS } from "@/lib/platform/mock-data";

const MONTHLY_REVENUE = [
  { month: "Jul", revenue: 42, leads: 18 },
  { month: "Aug", revenue: 58, leads: 24 },
  { month: "Sep", revenue: 51, leads: 20 },
  { month: "Oct", revenue: 67, leads: 29 },
  { month: "Nov", revenue: 74, leads: 32 },
  { month: "Dec", revenue: 89, leads: 38 },
  { month: "Jan", revenue: 95, leads: 41 },
];

const SERVICE_MIX = [
  { name: "Managed Staffing", value: 42, color: "#266EB6" },
  { name: "Payroll",          value: 24, color: "#F18024" },
  { name: "Permanent Hiring", value: 16, color: "#4a8fd4" },
  { name: "Compliance",       value: 10, color: "#d96a12" },
  { name: "BGV",              value: 8,  color: "#84b8f8" },
];

const REGIONAL_DATA = [
  { region: "North", revenue: 38, hires: 420 },
  { region: "South", revenue: 29, hires: 310 },
  { region: "West",  revenue: 22, hires: 250 },
  { region: "East",  revenue: 11, hires: 120 },
];

export default function CEOAnalyticsPage() {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <PlatformTopbar title="CEO Analytics" subtitle="Enterprise executive overview" />
      <main className="flex-1 overflow-y-auto p-6 space-y-5">

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard label="Monthly Revenue" value="₹89L" sub="vs ₹74L last month" trend="up" trendValue="+20%" icon={<DollarSign className="w-4 h-4" />} accentColor="#266EB6" />
          <MetricCard label="Active Placements" value={MOCK_METRICS.activePlacements} sub="Live workforce" trend="up" trendValue="+87" icon={<Users className="w-4 h-4" />} accentColor="#F18024" />
          <MetricCard label="Lead Conversion" value={`${MOCK_METRICS.conversionRate}%`} sub="34 qualified leads" trend="up" trendValue="+3.2%" icon={<TrendingUp className="w-4 h-4" />} accentColor="#266EB6" />
          <MetricCard label="NPS Score" value="72" sub="Associate satisfaction" trend="up" trendValue="+4" icon={<Target className="w-4 h-4" />} accentColor="#28a745" />
        </div>

        {/* Charts row 1 */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <div className="xl:col-span-2 rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <p className="text-sm font-semibold text-white mb-1" style={{ fontFamily: "var(--font-sans)" }}>Revenue & Lead Trend</p>
            <p className="text-[11px] text-white/40 mb-4">Monthly revenue (₹L) and new leads</p>
            <YomaAreaChart data={MONTHLY_REVENUE} dataKey="revenue" color="#266EB6" height={180} />
          </div>
          <div className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <p className="text-sm font-semibold text-white mb-1" style={{ fontFamily: "var(--font-sans)" }}>Service Mix</p>
            <p className="text-[11px] text-white/40 mb-2">Revenue contribution %</p>
            <YomaDonutChart data={SERVICE_MIX} height={190} innerRadius={52} outerRadius={78} />
          </div>
        </div>

        {/* Charts row 2 */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <div className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <p className="text-sm font-semibold text-white mb-1" style={{ fontFamily: "var(--font-sans)" }}>Regional Performance</p>
            <p className="text-[11px] text-white/40 mb-4">Revenue (₹L) and hires by region</p>
            <YomaBarChart
              data={REGIONAL_DATA}
              bars={[{ key: "revenue", label: "Revenue ₹L", color: "#266EB6" }, { key: "hires", label: "Hires", color: "#F18024" }]}
              xKey="region"
              height={160}
            />
          </div>

          {/* Operational KPIs */}
          <div className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <p className="text-sm font-semibold text-white mb-4" style={{ fontFamily: "var(--font-sans)" }}>Operational Scorecard</p>
            <div className="space-y-3">
              {[
                { label: "Payroll Accuracy",    value: 98.2, target: 98,   color: "#266EB6" },
                { label: "SLA Achievement",     value: 94.2, target: 95,   color: "#F18024" },
                { label: "Compliance Score",    value: 96.8, target: 97,   color: "#28a745" },
                { label: "BGV TAT (24h)",       value: 87,   target: 90,   color: "#266EB6" },
                { label: "Ticket Resolution",   value: 91,   target: 95,   color: "#F18024" },
              ].map((kpi) => (
                <div key={kpi.label}>
                  <div className="flex justify-between text-[12px] mb-1">
                    <span className="text-white/55">{kpi.label}</span>
                    <span className="font-semibold" style={{ color: kpi.value >= kpi.target ? "#28a745" : "#F18024" }}>{kpi.value}%</span>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.08)" }}>
                    <div className="h-full rounded-full" style={{ width: `${kpi.value}%`, background: kpi.value >= kpi.target ? kpi.color : "#F18024" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard label="Open Tickets"     value={MOCK_METRICS.openTickets} sub={`${MOCK_METRICS.escalations} escalations`} icon={<TicketIcon className="w-4 h-4" />} accentColor="#266EB6" />
          <MetricCard label="Payroll Accuracy" value={`${MOCK_METRICS.payrollAccuracy}%`} icon={<CheckCircle className="w-4 h-4" />} accentColor="#28a745" />
          <MetricCard label="Compliance"       value={`${MOCK_METRICS.complianceScore}%`} icon={<Activity className="w-4 h-4" />} accentColor="#F18024" />
          <MetricCard label="Pipeline Value"   value={`₹${(MOCK_METRICS.revenuePipeline/100000).toFixed(1)}L`} icon={<BarChart3 className="w-4 h-4" />} accentColor="#266EB6" />
        </div>

      </main>
    </div>
  );
}
