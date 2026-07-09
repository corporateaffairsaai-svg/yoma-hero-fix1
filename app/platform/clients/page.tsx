"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Users, Search, Plus, TrendingUp } from "lucide-react";
import PlatformTopbar from "@/components/platform/shared/PlatformTopbar";
import { MOCK_CLIENTS } from "@/lib/platform/mock-data";
import { cn } from "@/lib/utils";

const ease: [number, number, number, number] = [0.19, 1, 0.22, 1];

const IND_COLORS: Record<string, string> = {
  "Banking": "#266EB6", "IT": "#4a8fd4", "E-Commerce": "#F18024",
  "Retail": "#fbb470", "Manufacturing": "#28a745", "Food Tech": "#d96a12", "Real Estate": "#84b8f8",
};

export default function ClientsPage() {
  const [search, setSearch] = useState("");
  const filtered = MOCK_CLIENTS.filter((c) =>
    !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.industry.toLowerCase().includes(search.toLowerCase())
  );
  const totalRevenue = MOCK_CLIENTS.reduce((s, c) => s + c.revenue, 0);
  const totalPlacements = MOCK_CLIENTS.reduce((s, c) => s + c.placements, 0);

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <PlatformTopbar title="Client Accounts" subtitle="Enterprise clients and placement revenue" />
      <main className="flex-1 overflow-y-auto p-6 space-y-5">

        {/* KPIs */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {[
            { l: "Active Clients",    v: `${MOCK_CLIENTS.filter(c=>c.status==="Active").length}`, c: "#266EB6" },
            { l: "Total Placements",  v: totalPlacements.toLocaleString("en-IN"),                 c: "#F18024" },
            { l: "Total Revenue",     v: `₹${(totalRevenue/10000000).toFixed(1)}Cr`,              c: "#28a745" },
            { l: "Avg Revenue/Client",v: `₹${Math.round(totalRevenue/MOCK_CLIENTS.length/100000)}L`, c: "#266EB6" },
          ].map((m) => (
            <div key={m.l} className="rounded-xl p-4" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <p className="text-xl font-bold mb-1" style={{ color: m.c, fontFamily: "var(--font-sans)" }}>{m.v}</p>
              <p className="text-[12px] text-white/40">{m.l}</p>
            </div>
          ))}
        </div>

        {/* Search + add */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/35 pointer-events-none" />
            <input type="search" placeholder="Search clients..." value={search} onChange={(e) => setSearch(e.target.value)} className="h-9 pl-9 pr-4 rounded-lg text-[13px] text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#266EB6] w-full" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)" }} />
          </div>
          <button type="button" className="flex items-center gap-1.5 h-9 px-4 rounded-lg text-[13px] text-white font-semibold ml-auto" style={{ background: "#266EB6" }}>
            <Plus className="w-4 h-4" />New Client
          </button>
        </div>

        {/* Client grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {filtered.map((c, i) => (
            <motion.div key={c.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: i * 0.05, ease }}
              className="rounded-xl p-5 cursor-pointer transition-all hover:border-[rgba(38,110,182,0.40)]" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm shrink-0" style={{ background: IND_COLORS[c.industry] ?? "#266EB6" }}>{c.name[0]}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] font-bold text-white/90 truncate" style={{ fontFamily: "var(--font-sans)" }}>{c.name}</p>
                  <p className="text-[11px] mt-0.5" style={{ color: IND_COLORS[c.industry] ?? "#266EB6" }}>{c.industry}</p>
                </div>
              </div>
              <div className="space-y-1.5 mb-4 text-[12px] text-white/45">
                <div className="flex items-center gap-1.5"><MapPin className="w-3 h-3" />{c.city}</div>
                <div className="flex items-center gap-1.5"><Users className="w-3 h-3" />{c.placements} placements</div>
                <div className="flex items-center gap-1.5"><TrendingUp className="w-3 h-3" />Since {c.since}</div>
              </div>
              <div className="flex items-center justify-between pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                <span className="text-[13px] font-bold" style={{ color: "#F18024" }}>₹{(c.revenue/10000000).toFixed(1)}Cr</span>
                <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full", c.status === "Active" ? "text-[#28a745] bg-[rgba(40,167,69,0.12)]" : "text-[#F18024] bg-[rgba(241,128,36,0.12)]")}>{c.status}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
