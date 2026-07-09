"use client";

import PlatformTopbar from "@/components/platform/shared/PlatformTopbar";
import { Search, Plus, BookOpen, Tag, Eye } from "lucide-react";

const ARTICLES = [
  { id: "kb-001", title: "How to process PF withdrawal claim",          category: "PF / ESI",    views: 342, tags: ["pf", "withdrawal", "uan"] },
  { id: "kb-002", title: "Payroll processing timeline and SLA",         category: "Payroll",     views: 289, tags: ["payroll", "sla", "timeline"] },
  { id: "kb-003", title: "PT registration renewal process",             category: "Compliance",  views: 198, tags: ["pt", "compliance", "registration"] },
  { id: "kb-004", title: "BGV checklist — new joinee verification",     category: "BGV",         views: 156, tags: ["bgv", "verification", "joinee"] },
  { id: "kb-005", title: "How YOMA handles managed staffing contracts", category: "Staffing",    views: 421, tags: ["staffing", "contract", "managed"] },
  { id: "kb-006", title: "ESI contribution rates and deadlines",        category: "PF / ESI",    views: 267, tags: ["esi", "contribution", "statutory"] },
];

export default function KnowledgePage() {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <PlatformTopbar title="Knowledge Base" subtitle="AI-searchable company knowledge for ticket resolution" />
      <main className="flex-1 overflow-y-auto p-6 space-y-5">

        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 w-3.5 h-3.5 text-white/35 pointer-events-none top-1/2 -translate-y-1/2" />
            <input type="search" placeholder="Search knowledge base..." className="h-9 pl-9 pr-4 rounded-lg text-[13px] text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#266EB6] w-full" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)" }} />
          </div>
          <button type="button" className="flex items-center gap-1.5 h-9 px-4 rounded-lg text-[13px] text-white font-semibold" style={{ background: "#266EB6" }}>
            <Plus className="w-4 h-4" /> New Article
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {ARTICLES.map((a) => (
            <div key={a.id} className="rounded-xl p-5 cursor-pointer hover:border-[rgba(38,110,182,0.40)] transition-all" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="flex items-start gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(38,110,182,0.15)" }}>
                  <BookOpen className="w-4 h-4" style={{ color: "#266EB6" }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-white/85 leading-snug">{a.title}</p>
                  <p className="text-[11px] text-[#84b8f8] mt-1">{a.category}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {a.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="flex items-center gap-1 text-[10px] text-white/40 px-1.5 py-0.5 rounded" style={{ background: "rgba(255,255,255,0.06)" }}>
                      <Tag className="w-2.5 h-2.5" />{tag}
                    </span>
                  ))}
                </div>
                <span className="flex items-center gap-1 text-[11px] text-white/30">
                  <Eye className="w-3 h-3" />{a.views}
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
