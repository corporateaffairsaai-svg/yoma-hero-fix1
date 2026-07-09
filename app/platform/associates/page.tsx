"use client";
import PlatformTopbar from "@/components/platform/shared/PlatformTopbar";
import { MapPin, Briefcase } from "lucide-react";

const ASSOCIATES = [
  { name: "Suresh Yadav",   role: "Picker Packer",      client: "BigBasket",    city: "Kanpur",    status: "Active" },
  { name: "Reena Kumari",   role: "Customer Support",   client: "Zomato",       city: "Bengaluru", status: "Active" },
  { name: "Manoj Gupta",    role: "Warehouse Exec",     client: "Amazon India", city: "Delhi",     status: "Active" },
  { name: "Sunita Devi",    role: "Field Executive",    client: "Reliance",     city: "Mumbai",    status: "Active" },
  { name: "Ramesh Tiwari",  role: "BGV Coordinator",    client: "Wipro",        city: "Pune",      status: "Active" },
  { name: "Kavitha R.",     role: "Payroll Analyst",    client: "HDFC Bank",    city: "Chennai",   status: "Active" },
];

export default function AssociatesPage() {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <PlatformTopbar title="Associates" subtitle="Active workforce — placements and employment data" />
      <main className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {ASSOCIATES.map((a) => (
            <div key={a.name} className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold" style={{ background: "#266EB6" }}>{a.name[0]}</div>
                <div>
                  <p className="text-[14px] font-semibold text-white/85">{a.name}</p>
                  <p className="text-[11px] text-[#84b8f8]">{a.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-[12px] text-white/40">
                <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />{a.client}</span>
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{a.city}</span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
