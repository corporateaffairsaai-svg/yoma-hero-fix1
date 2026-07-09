"use client";

import PlatformTopbar from "@/components/platform/shared/PlatformTopbar";
import { FileText, Download } from "lucide-react";

const REPORTS = [
  { name: "Monthly Payroll Summary",      category: "Payroll",    generated: "1 Jan 2025",   size: "2.4 MB" },
  { name: "Placement Report — Dec 2024",  category: "HR",         generated: "2 Jan 2025",   size: "1.8 MB" },
  { name: "SLA Performance — Q3",        category: "Operations", generated: "1 Oct 2024",   size: "890 KB" },
  { name: "Lead Conversion — Monthly",   category: "Sales",      generated: "2 Jan 2025",   size: "1.1 MB" },
  { name: "Compliance Audit — Dec 2024", category: "Compliance", generated: "3 Jan 2025",   size: "3.2 MB" },
  { name: "BGV Turnaround Report",       category: "HR Ops",     generated: "1 Jan 2025",   size: "560 KB" },
];

const CAT_COLORS: Record<string, string> = {
  Payroll: "#266EB6", HR: "#F18024", Operations: "#28a745", Sales: "#84b8f8", Compliance: "#fbb470", "HR Ops": "#d96a12",
};

export default function ReportsPage() {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <PlatformTopbar title="Reports" subtitle="Auto-generated enterprise reports" />
      <main className="flex-1 overflow-y-auto p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {REPORTS.map((r) => (
            <div key={r.name} className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${CAT_COLORS[r.category] ?? "#266EB6"}18` }}>
                  <FileText className="w-4 h-4" style={{ color: CAT_COLORS[r.category] ?? "#266EB6" }} />
                </div>
                <button type="button" aria-label={`Download ${r.name}`} className="flex items-center gap-1 text-[11px] text-white/35 hover:text-[#266EB6] transition-colors mt-1">
                  <Download className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[13px] font-semibold text-white/85 mb-1">{r.name}</p>
              <div className="flex items-center justify-between text-[11px] text-white/35">
                <span style={{ color: CAT_COLORS[r.category] ?? "#266EB6" }}>{r.category}</span>
                <span>{r.generated}</span>
                <span>{r.size}</span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
