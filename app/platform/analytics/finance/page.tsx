"use client";

import PlatformTopbar from "@/components/platform/shared/PlatformTopbar";
import { MetricCard } from "@/components/platform/shared/ui";
import { YomaAreaChart } from "@/components/platform/charts/Charts";
import { DollarSign, TrendingUp, CheckCircle, Activity } from "lucide-react";

const PAYROLL_TREND = [
  { month: "Aug", amount: 3.8, accuracy: 97.8 }, { month: "Sep", amount: 4.0, accuracy: 98.0 },
  { month: "Oct", amount: 4.1, accuracy: 98.1 }, { month: "Nov", amount: 4.2, accuracy: 98.0 },
  { month: "Dec", amount: 4.1, accuracy: 98.2 }, { month: "Jan", amount: 4.2, accuracy: 98.2 },
];

export default function FinanceAnalyticsPage() {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <PlatformTopbar title="Finance Analytics" subtitle="Payroll, billing and financial performance" />
      <main className="flex-1 overflow-y-auto p-6 space-y-5">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard label="Payroll Processed" value="₹4.2Cr" sub="This month" trend="up" trendValue="+2.4%" icon={<DollarSign className="w-4 h-4" />} accentColor="#266EB6" />
          <MetricCard label="Payroll Accuracy"  value="98.2%" trend="up" trendValue="+0.3%" icon={<CheckCircle className="w-4 h-4" />} accentColor="#28a745" />
          <MetricCard label="Billing Raised"    value="₹89L" sub="vs ₹74L target" trend="up" trendValue="+20%" icon={<TrendingUp className="w-4 h-4" />} accentColor="#F18024" />
          <MetricCard label="Outstanding"       value="₹12L" sub="15 invoices" icon={<Activity className="w-4 h-4" />} accentColor="#dc3545" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <div className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <p className="text-sm font-semibold text-white mb-1" style={{ fontFamily: "var(--font-sans)" }}>Monthly Payroll (₹Cr)</p>
            <p className="text-[11px] text-white/40 mb-4">Amount processed</p>
            <YomaAreaChart data={PAYROLL_TREND} dataKey="amount" color="#266EB6" height={170} />
          </div>

          <div className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <p className="text-sm font-semibold text-white mb-1" style={{ fontFamily: "var(--font-sans)" }}>Statutory Compliance Status</p>
            <p className="text-[11px] text-white/40 mb-4">Current month filings</p>
            <div className="space-y-2.5">
              {[
                { label: "PF Contribution Filed",  status: "Filed",   ok: true,  date: "10 Jan" },
                { label: "ESI Contribution Filed", status: "Filed",   ok: true,  date: "10 Jan" },
                { label: "PT Challan",             status: "Pending", ok: false, date: "Due 15 Jan" },
                { label: "TDS Deposit",            status: "Filed",   ok: true,  date: "7 Jan" },
                { label: "LWF",                    status: "Filed",   ok: true,  date: "5 Jan" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between px-3.5 py-2.5 rounded-lg" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <span className="text-[13px] text-white/70">{item.label}</span>
                  <div className="flex items-center gap-2.5">
                    <span className="text-[11px] text-white/35">{item.date}</span>
                    <span
                      className="text-[11px] font-semibold px-2 py-0.5 rounded"
                      style={{
                        background: item.ok ? "rgba(40,167,69,0.15)" : "rgba(241,128,36,0.15)",
                        color: item.ok ? "#28a745" : "#F18024",
                      }}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
