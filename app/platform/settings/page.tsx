"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings, Bell, Shield, Users, Mail, Zap, Database,
  Globe, AlertTriangle, ChevronRight, Check,
} from "lucide-react";
import PlatformTopbar from "@/components/platform/shared/PlatformTopbar";
import { cn } from "@/lib/utils";

const ease: [number, number, number, number] = [0.19, 1, 0.22, 1];

const SECTIONS = [
  { icon: <Users className="w-5 h-5" />,     key: "team",          title: "Team & Roles",         desc: "Manage platform users, departments, roles and permissions"       },
  { icon: <Bell className="w-5 h-5" />,       key: "notifications", title: "Notifications",         desc: "Configure email, SMS, WhatsApp and browser push alerts"          },
  { icon: <Zap className="w-5 h-5" />,        key: "ai",            title: "AI Configuration",      desc: "Routing rules, confidence thresholds, prompt templates"           },
  { icon: <Mail className="w-5 h-5" />,       key: "email",         title: "Email Integration",     desc: "Connect mailboxes for auto ticket creation via inbound email"     },
  { icon: <AlertTriangle className="w-5 h-5" />, key: "sla",        title: "SLA Rules",             desc: "Priority-based resolution targets and escalation policies"        },
  { icon: <Shield className="w-5 h-5" />,     key: "security",      title: "Security & Auth",       desc: "SSO, JWT expiry, 2FA, session management and audit logs"         },
  { icon: <Database className="w-5 h-5" />,   key: "integrations",  title: "Integrations",          desc: "Connect Supabase, Resend, Twilio, WhatsApp Business API"          },
  { icon: <Globe className="w-5 h-5" />,      key: "general",       title: "General",               desc: "Platform name, logo, timezone, regional settings, branding"      },
];

const SLA_RULES = [
  { priority: "Critical", response: "1h",   resolution: "4h",  escalate1: "2h",  escalate2: "4h",  color: "#dc3545" },
  { priority: "High",     response: "4h",   resolution: "24h", escalate1: "12h", escalate2: "20h", color: "#F18024" },
  { priority: "Medium",   response: "8h",   resolution: "48h", escalate1: "24h", escalate2: "36h", color: "#266EB6" },
  { priority: "Low",      response: "24h",  resolution: "96h", escalate1: "48h", escalate2: "72h", color: "#6c757d" },
];

const NOTIF_SETTINGS = [
  { label: "New ticket created",        email: true, sms: false, whatsapp: true  },
  { label: "SLA breach warning (80%)",  email: true, sms: true,  whatsapp: true  },
  { label: "Ticket escalated",          email: true, sms: true,  whatsapp: true  },
  { label: "New business lead",         email: true, sms: false, whatsapp: false },
  { label: "Ticket resolved",           email: true, sms: false, whatsapp: false },
  { label: "Daily digest",              email: true, sms: false, whatsapp: false },
];

function SLAPanel() {
  return (
    <div className="space-y-4">
      <p className="text-[11px] text-white/40 mb-4">SLA targets and escalation policies by ticket priority</p>
      <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="grid text-[11px] font-semibold uppercase tracking-wider text-white/30 px-5 py-3" style={{ gridTemplateColumns: "120px 1fr 1fr 1fr 1fr", background: "rgba(255,255,255,0.025)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <span>Priority</span><span>1st Response</span><span>Resolution</span><span>Escalate (L1)</span><span>Escalate (L2)</span>
        </div>
        {SLA_RULES.map((r) => (
          <div key={r.priority} className="grid items-center px-5 py-3.5 text-[13px]" style={{ gridTemplateColumns: "120px 1fr 1fr 1fr 1fr", borderBottom: "1px solid rgba(255,255,255,0.04)", background: "rgba(11,20,32,0.80)" }}>
            <span className="font-semibold" style={{ color: r.color }}>{r.priority}</span>
            <span className="text-white/70">{r.response}</span>
            <span className="text-white/70">{r.resolution}</span>
            <span className="text-white/50">{r.escalate1}</span>
            <span className="text-white/50">{r.escalate2}</span>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-white/30">Escalation at 96h → CEO Dashboard. All timers run on business hours (Mon–Sat, 9AM–7PM IST).</p>
    </div>
  );
}

function NotificationsPanel() {
  const [settings, setSettings] = useState(NOTIF_SETTINGS);
  const toggle = (i: number, ch: "email" | "sms" | "whatsapp") => {
    setSettings((prev) => prev.map((s, idx) => idx === i ? { ...s, [ch]: !s[ch] } : s));
  };
  return (
    <div className="space-y-4">
      <p className="text-[11px] text-white/40 mb-4">Configure which events trigger notifications on each channel</p>
      <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="grid text-[11px] font-semibold uppercase tracking-wider text-white/30 px-5 py-3" style={{ gridTemplateColumns: "1fr 80px 80px 100px", background: "rgba(255,255,255,0.025)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <span>Event</span><span className="text-center">Email</span><span className="text-center">SMS</span><span className="text-center">WhatsApp</span>
        </div>
        {settings.map((s, i) => (
          <div key={s.label} className="grid items-center px-5 py-3" style={{ gridTemplateColumns: "1fr 80px 80px 100px", borderBottom: "1px solid rgba(255,255,255,0.04)", background: "rgba(11,20,32,0.80)" }}>
            <span className="text-[13px] text-white/75">{s.label}</span>
            {(["email", "sms", "whatsapp"] as const).map((ch) => (
              <div key={ch} className="flex justify-center">
                <button type="button" onClick={() => toggle(i, ch)}
                  className={cn("w-8 h-5 rounded-full transition-all duration-200 relative", s[ch] ? "bg-[#266EB6]" : "bg-white/12")}>
                  <span className={cn("absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform duration-200", s[ch] ? "translate-x-3" : "translate-x-0.5")} />
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function AIConfigPanel() {
  const [threshold, setThreshold] = useState(80);
  return (
    <div className="space-y-6">
      <p className="text-[11px] text-white/40">Configure AI assistant behaviour, confidence thresholds and routing rules</p>
      <div>
        <label className="text-[13px] text-white/70 block mb-3">KB Confidence Threshold ({threshold}%)</label>
        <p className="text-[11px] text-white/40 mb-2">Messages above this confidence will be answered automatically without creating a ticket</p>
        <input type="range" min={50} max={95} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} className="w-full accent-[#266EB6]" />
        <div className="flex justify-between text-[10px] text-white/30 mt-1"><span>50% (permissive)</span><span>95% (strict)</span></div>
      </div>
      <div className="space-y-3">
        <p className="text-[13px] text-white/70 font-semibold">Auto-actions</p>
        {[
          { label: "Auto-create ticket when confidence < threshold", enabled: true  },
          { label: "Auto-assign ticket owner based on department",   enabled: true  },
          { label: "Auto-send email acknowledgement on ticket create",enabled: true  },
          { label: "Auto-escalate after SLA breach",                 enabled: true  },
          { label: "Auto-close resolved tickets after 7 days",       enabled: false },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-between px-4 py-3 rounded-lg" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
            <span className="text-[13px] text-white/65">{item.label}</span>
            <span className={cn("flex items-center gap-1 text-[11px] font-semibold", item.enabled ? "text-[#28a745]" : "text-white/30")}>
              {item.enabled ? <><Check className="w-3 h-3" />Enabled</> : "Disabled"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <PlatformTopbar title="Platform Settings" subtitle="Configuration, integrations and administration" />
      <main className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 xl:grid-cols-[280px_1fr] gap-6 max-w-6xl">
          {/* Section list */}
          <div className="space-y-1">
            {SECTIONS.map((s, i) => (
              <motion.button key={s.key} type="button" onClick={() => setActiveSection(activeSection === s.key ? null : s.key)}
                initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: i * 0.04, ease }}
                className={cn("w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-left transition-all", activeSection === s.key ? "text-white" : "text-white/55 hover:text-white/80 hover:bg-white/4")}
                style={activeSection === s.key ? { background: "rgba(38,110,182,0.18)", border: "1px solid rgba(38,110,182,0.35)" } : { border: "1px solid transparent" }}>
                <span className={cn("shrink-0", activeSection === s.key ? "text-[#266EB6]" : "")}>{s.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold" style={{ fontFamily: "var(--font-sans)" }}>{s.title}</p>
                  <p className="text-[11px] text-white/35 mt-0.5 truncate">{s.desc}</p>
                </div>
                <ChevronRight className={cn("w-4 h-4 shrink-0 transition-transform", activeSection === s.key ? "rotate-90 text-[#266EB6]" : "text-white/20")} />
              </motion.button>
            ))}
          </div>

          {/* Panel */}
          <div>
            {!activeSection && (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <Settings className="w-10 h-10 text-white/15 mb-4" />
                <p className="text-[14px] text-white/40">Select a settings section to configure</p>
              </div>
            )}
            {activeSection === "sla" && (
              <div className="rounded-xl p-6" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <p className="text-base font-bold text-white mb-5" style={{ fontFamily: "var(--font-sans)" }}>SLA Rules</p>
                <SLAPanel />
              </div>
            )}
            {activeSection === "notifications" && (
              <div className="rounded-xl p-6" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <p className="text-base font-bold text-white mb-5" style={{ fontFamily: "var(--font-sans)" }}>Notification Settings</p>
                <NotificationsPanel />
              </div>
            )}
            {activeSection === "ai" && (
              <div className="rounded-xl p-6" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <p className="text-base font-bold text-white mb-5" style={{ fontFamily: "var(--font-sans)" }}>AI Configuration</p>
                <AIConfigPanel />
              </div>
            )}
            {activeSection && !["sla", "notifications", "ai"].includes(activeSection) && (
              <div className="rounded-xl p-6" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <p className="text-base font-bold text-white mb-2" style={{ fontFamily: "var(--font-sans)" }}>
                  {SECTIONS.find((s) => s.key === activeSection)?.title}
                </p>
                <p className="text-[13px] text-white/40 mb-6">{SECTIONS.find((s) => s.key === activeSection)?.desc}</p>
                <div className="flex items-center justify-center h-32 rounded-xl" style={{ border: "1px dashed rgba(255,255,255,0.10)" }}>
                  <p className="text-[13px] text-white/30">Configuration panel — connect your backend to activate</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
