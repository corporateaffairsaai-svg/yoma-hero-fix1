"use client";

import { useState } from "react";
import { use } from "react";
import { User, Building2, Mail, Phone, AlertTriangle,
  CheckCircle, MessageSquare, FileText, Send, ChevronLeft,
  Zap, Activity,
} from "lucide-react";
import Link from "next/link";
import PlatformTopbar from "@/components/platform/shared/PlatformTopbar";
import { StatusBadge, PriorityBadge, EscalationBadge } from "@/components/platform/shared/ui";
import { MOCK_TICKETS } from "@/lib/platform/mock-data";
import { cn } from "@/lib/utils";

export default function TicketDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const ticket = MOCK_TICKETS.find((t) => t.id === id) ?? MOCK_TICKETS[0];

  const [activeTab, setActiveTab] = useState<"conversation" | "notes" | "timeline">("conversation");
  const [reply, setReply] = useState("");
  const [note, setNote] = useState("");

  const timelineEvents = [
    { time: ticket.createdAt,   event: "Ticket created",            type: "create",  actor: "AI System"         },
    { time: ticket.updatedAt,   event: "AI classified and assigned", type: "ai",      actor: "YOMA AI"           },
    { time: ticket.updatedAt,   event: `Assigned to ${ticket.ownerName ?? "team"}`, type: "assign", actor: "Auto Router" },
    ...(ticket.escalationLevel > 0 ? [{ time: ticket.updatedAt, event: "Escalated to manager", type: "escalate", actor: "SLA Engine" }] : []),
  ];

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <PlatformTopbar title="Ticket Detail" />

      <main className="flex-1 overflow-y-auto p-6">
        {/* Back */}
        <Link href="/platform/tickets" className="inline-flex items-center gap-1.5 text-[13px] text-white/45 hover:text-white/75 mb-5 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back to Tickets
        </Link>

        <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-5">

          {/* ── Left: main content ──────────────────────────── */}
          <div className="space-y-4">

            {/* Header card */}
            <div className="rounded-xl p-5" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[12px] font-mono text-[#84b8f8]">{ticket.id}</span>
                    <StatusBadge status={ticket.status} />
                    <PriorityBadge priority={ticket.priority} />
                    {ticket.escalationLevel > 0 && <EscalationBadge level={ticket.escalationLevel} />}
                  </div>
                  <h2 className="text-lg font-bold text-white" style={{ fontFamily: "var(--font-sans)" }}>{ticket.title}</h2>
                  <p className="mt-2 text-[13px] text-white/55 leading-relaxed">{ticket.description}</p>
                </div>

                {/* SLA */}
                <div className="shrink-0 text-right">
                  <p className="text-[10px] text-white/35 uppercase tracking-wider mb-1">SLA Deadline</p>
                  <p className={cn("text-sm font-bold", ticket.slaBreached ? "text-[#dc3545]" : "text-white/75")}>
                    {new Date(ticket.slaDeadline).toLocaleDateString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                  </p>
                  {ticket.slaBreached && (
                    <span className="flex items-center justify-end gap-1 text-[11px] text-[#dc3545] mt-1">
                      <AlertTriangle className="w-3 h-3" /> Breached
                    </span>
                  )}
                </div>
              </div>

              {/* AI Summary */}
              {ticket.aiSummary && (
                <div className="mt-4 rounded-lg px-4 py-3 flex gap-3" style={{ background: "rgba(38,110,182,0.10)", border: "1px solid rgba(38,110,182,0.20)" }}>
                  <Zap className="w-4 h-4 text-[#266EB6] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-semibold text-[#84b8f8] uppercase tracking-wider mb-1">AI Summary</p>
                    <p className="text-[13px] text-white/70">{ticket.aiSummary}</p>
                    {ticket.sentimentScore !== undefined && (
                      <div className="flex items-center gap-3 mt-2 text-[11px] text-white/40">
                        <span>Sentiment: <span style={{ color: ticket.sentimentScore < -0.3 ? "#dc3545" : "#28a745" }}>{ticket.sentimentScore < -0.3 ? "Negative" : "Neutral"}</span></span>
                        <span>Urgency: <span style={{ color: "#F18024" }}>{ticket.urgencyScore}/100</span></span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Tabs */}
            <div className="rounded-xl overflow-hidden" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="flex" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                {(["conversation", "notes", "timeline"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "flex items-center gap-2 px-5 py-3.5 text-[13px] font-medium capitalize transition-colors border-b-2",
                      activeTab === tab
                        ? "text-[#84b8f8] border-[#266EB6]"
                        : "text-white/40 border-transparent hover:text-white/65"
                    )}
                  >
                    {tab === "conversation" && <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />}
                    {tab === "notes"        && <FileText className="w-3.5 h-3.5" aria-hidden="true" />}
                    {tab === "timeline"     && <Activity className="w-3.5 h-3.5" aria-hidden="true" />}
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              <div className="p-5">
                {activeTab === "conversation" && (
                  <div className="space-y-4">
                    <div className="rounded-lg p-4" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold text-white" style={{ background: "#58585A" }}>
                          {ticket.customerName[0]}
                        </div>
                        <span className="text-[12px] font-semibold text-white/75">{ticket.customerName}</span>
                        <span className="text-[10px] text-white/30">{new Date(ticket.createdAt).toLocaleDateString("en-IN")}</span>
                      </div>
                      <p className="text-[13px] text-white/65 leading-relaxed">{ticket.description}</p>
                    </div>

                    {/* Reply box */}
                    <div>
                      <label htmlFor="reply" className="text-[11px] text-white/40 uppercase tracking-wider block mb-2">Reply to customer</label>
                      <textarea
                        id="reply"
                        value={reply}
                        onChange={(e) => setReply(e.target.value)}
                        placeholder="Type your reply here..."
                        rows={4}
                        className="w-full rounded-lg text-[13px] text-white placeholder:text-white/25 focus:outline-none focus:ring-1 focus:ring-[#266EB6] resize-none p-3.5"
                        style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.10)" }}
                      />
                      <div className="flex items-center justify-between mt-2">
                        <button type="button" className="text-[12px] text-[#266EB6] hover:text-[#4a8fd4]">
                          ✦ Generate AI Reply
                        </button>
                        <button
                          type="button"
                          disabled={!reply.trim()}
                          className="flex items-center gap-2 h-8 px-4 rounded-lg text-[13px] text-white font-semibold disabled:opacity-40 transition-opacity"
                          style={{ background: "#266EB6" }}
                        >
                          <Send className="w-3.5 h-3.5" aria-hidden="true" /> Send Reply
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "notes" && (
                  <div className="space-y-4">
                    <div className="text-[13px] text-white/40 italic">No internal notes yet.</div>
                    <div>
                      <label htmlFor="note" className="text-[11px] text-white/40 uppercase tracking-wider block mb-2">Add internal note</label>
                      <textarea
                        id="note"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Add a note visible only to the team..."
                        rows={3}
                        className="w-full rounded-lg text-[13px] text-white placeholder:text-white/25 focus:outline-none focus:ring-1 focus:ring-[#266EB6] resize-none p-3.5"
                        style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.10)" }}
                      />
                      <div className="flex justify-end mt-2">
                        <button
                          type="button"
                          disabled={!note.trim()}
                          className="flex items-center gap-2 h-8 px-4 rounded-lg text-[13px] text-white font-semibold disabled:opacity-40"
                          style={{ background: "#266EB6" }}
                        >
                          Add Note
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "timeline" && (
                  <div className="space-y-4">
                    {timelineEvents.map((ev, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                          style={{
                            background: ev.type === "ai" ? "rgba(241,128,36,0.15)" :
                                        ev.type === "escalate" ? "rgba(220,53,69,0.15)" :
                                        "rgba(38,110,182,0.15)",
                          }}
                        >
                          {ev.type === "ai" ? <Zap className="w-3.5 h-3.5 text-[#F18024]" /> :
                           ev.type === "escalate" ? <AlertTriangle className="w-3.5 h-3.5 text-[#dc3545]" /> :
                           <CheckCircle className="w-3.5 h-3.5 text-[#266EB6]" />}
                        </div>
                        <div>
                          <p className="text-[13px] text-white/80">{ev.event}</p>
                          <p className="text-[11px] text-white/35 mt-0.5">
                            {ev.actor} · {new Date(ev.time).toLocaleDateString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ── Right: sidebar info ─────────────────────────── */}
          <div className="space-y-4">

            {/* Customer info */}
            <div className="rounded-xl p-4" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <p className="text-[11px] text-white/40 uppercase tracking-wider mb-3">Customer</p>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <User className="w-4 h-4 text-white/35 shrink-0" aria-hidden="true" />
                  <span className="text-[13px] text-white/80">{ticket.customerName}</span>
                </div>
                {ticket.companyName && (
                  <div className="flex items-center gap-2.5">
                    <Building2 className="w-4 h-4 text-white/35 shrink-0" aria-hidden="true" />
                    <span className="text-[13px] text-white/80">{ticket.companyName}</span>
                  </div>
                )}
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-white/35 shrink-0" aria-hidden="true" />
                  <span className="text-[13px] text-[#84b8f8]">{ticket.customerEmail}</span>
                </div>
                {ticket.customerPhone && (
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-white/35 shrink-0" aria-hidden="true" />
                    <span className="text-[13px] text-white/80">{ticket.customerPhone}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Ticket meta */}
            <div className="rounded-xl p-4" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <p className="text-[11px] text-white/40 uppercase tracking-wider mb-3">Ticket Info</p>
              <div className="space-y-2.5 text-[13px]">
                <div className="flex justify-between">
                  <span className="text-white/40">Category</span>
                  <span className="text-white/75 capitalize">{ticket.category.replace("_", " ")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Department</span>
                  <span className="text-white/75 capitalize">{ticket.department.replace(/_/g, " ")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Owner</span>
                  <span className="text-white/75">{ticket.ownerName ?? "Unassigned"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Created</span>
                  <span className="text-white/75">{new Date(ticket.createdAt).toLocaleDateString("en-IN")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">SLA Hours</span>
                  <span className="text-white/75">{ticket.slaHours}h</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="rounded-xl p-4 space-y-2" style={{ background: "rgba(11,20,32,0.80)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <p className="text-[11px] text-white/40 uppercase tracking-wider mb-3">Actions</p>
              {[
                { label: "Mark Resolved", color: "#28a745" },
                { label: "Escalate", color: "#dc3545" },
                { label: "Re-assign", color: "#266EB6" },
                { label: "Close Ticket", color: "#58585A" },
              ].map((action) => (
                <button
                  key={action.label}
                  type="button"
                  className="w-full h-8 rounded-lg text-[13px] font-medium text-white transition-opacity hover:opacity-80"
                  style={{ background: `${action.color}25`, border: `1px solid ${action.color}40`, color: action.color }}
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
