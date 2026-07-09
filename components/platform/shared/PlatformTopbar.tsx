"use client";

import { useState } from "react";
import { Bell, Search, Settings, ChevronDown, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNotificationsStore } from "@/lib/platform/store";

interface PlatformTopbarProps {
  title: string;
  subtitle?: string;
}

export default function PlatformTopbar({ title, subtitle }: PlatformTopbarProps) {
  const { unreadCount, notifications, markAllRead } = useNotificationsStore();
  const [showNotifs, setShowNotifs] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  return (
    <header
      className="flex items-center justify-between h-14 px-6 shrink-0"
      style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", background: "rgba(10,22,40,0.95)" }}
    >
      {/* Title */}
      <div>
        <h1 className="text-[15px] font-bold text-white" style={{ fontFamily: "var(--font-sans)" }}>
          {title}
        </h1>
        {subtitle && <p className="text-[11px] text-white/40 mt-0.5">{subtitle}</p>}
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <div className="relative hidden md:flex items-center">
          <Search className="absolute left-3 w-3.5 h-3.5 text-white/35 pointer-events-none" aria-hidden="true" />
          <input
            type="search"
            placeholder="Search tickets, leads..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            aria-label="Search platform"
            className="h-8 pl-8 pr-4 rounded-lg text-[13px] text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#266EB6] w-52"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)" }}
          />
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowNotifs(!showNotifs)}
            aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ""}`}
            className="relative flex items-center justify-center w-8 h-8 rounded-lg text-white/55 hover:text-white hover:bg-white/8 transition-colors"
          >
            <Bell className="w-4 h-4" aria-hidden="true" />
            {unreadCount > 0 && (
              <span
                className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center text-[9px] font-bold text-white"
                style={{ background: "#F18024" }}
              >
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          {/* Notifications dropdown */}
          {showNotifs && (
            <div
              className="absolute right-0 top-10 w-80 rounded-xl shadow-[var(--shadow-2xl)] z-50 overflow-hidden"
              style={{ background: "#0a1628", border: "1px solid rgba(255,255,255,0.12)" }}
            >
              <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                <span className="text-sm font-semibold text-white">Notifications</span>
                <button type="button" onClick={markAllRead} className="text-[11px] text-[#266EB6] hover:text-[#4a8fd4]">
                  Mark all read
                </button>
              </div>
              {notifications.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-white/35">No notifications</div>
              ) : (
                <div className="max-h-64 overflow-y-auto">
                  {notifications.slice(0, 8).map((n) => (
                    <div
                      key={n.id}
                      className={cn(
                        "px-4 py-3 border-b transition-colors cursor-pointer",
                        !n.isRead ? "bg-[rgba(38,110,182,0.08)]" : ""
                      )}
                      style={{ borderColor: "rgba(255,255,255,0.05)" }}
                    >
                      <p className="text-[13px] font-medium text-white/85">{n.title}</p>
                      <p className="text-[11px] text-white/40 mt-0.5 truncate">{n.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Settings */}
        <button
          type="button"
          aria-label="Settings"
          className="flex items-center justify-center w-8 h-8 rounded-lg text-white/55 hover:text-white hover:bg-white/8 transition-colors"
        >
          <Settings className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* User */}
        <button
          type="button"
          aria-label="User menu"
          className="flex items-center gap-2 h-8 px-2 rounded-lg text-white/70 hover:bg-white/8 transition-colors"
        >
          <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold" style={{ background: "#266EB6" }}>
            <User className="w-3.5 h-3.5" />
          </div>
          <span className="text-[13px] text-white/70 hidden md:inline">Admin</span>
          <ChevronDown className="w-3 h-3 text-white/40" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
