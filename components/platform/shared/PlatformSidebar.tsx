"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  TicketIcon,
  Users,
  TrendingUp,
  Briefcase,
  BarChart3,
  Settings,
  UserCheck,
  Building2,
  FileText,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import NavLogo from "@/components/layout/NavLogo";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: number;
  children?: { label: string; href: string }[];
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    href: "/platform",
    icon: <LayoutDashboard className="w-4 h-4" />,
  },
  {
    label: "Tickets",
    href: "/platform/tickets",
    icon: <TicketIcon className="w-4 h-4" />,
    badge: 23,
  },
  {
    label: "CRM / Leads",
    href: "/platform/leads",
    icon: <TrendingUp className="w-4 h-4" />,
  },
  {
    label: "Recruitment",
    href: "/platform/recruitment",
    icon: <UserCheck className="w-4 h-4" />,
  },
  {
    label: "Clients",
    href: "/platform/clients",
    icon: <Building2 className="w-4 h-4" />,
  },
  {
    label: "Associates",
    href: "/platform/associates",
    icon: <Users className="w-4 h-4" />,
  },
  {
    label: "Analytics",
    href: "/platform/analytics",
    icon: <BarChart3 className="w-4 h-4" />,
    children: [
      { label: "CEO Dashboard",  href: "/platform/analytics/ceo"       },
      { label: "Sales",          href: "/platform/analytics/sales"      },
      { label: "HR",             href: "/platform/analytics/hr"         },
      { label: "Operations",     href: "/platform/analytics/operations" },
      { label: "Finance",        href: "/platform/analytics/finance"    },
    ],
  },
  {
    label: "Reports",
    href: "/platform/reports",
    icon: <FileText className="w-4 h-4" />,
  },
  {
    label: "Knowledge Base",
    href: "/platform/knowledge",
    icon: <Briefcase className="w-4 h-4" />,
  },
  {
    label: "Settings",
    href: "/platform/settings",
    icon: <Settings className="w-4 h-4" />,
  },
];

export default function PlatformSidebar() {
  const pathname  = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [expandedItem, setExpandedItem] = useState<string | null>("Analytics");

  const isActive = (href: string) =>
    pathname === href || (href !== "/platform" && pathname.startsWith(href));

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 240 }}
      transition={{ duration: 0.22, ease: [0.25, 1, 0.5, 1] }}
      className="relative flex flex-col shrink-0 h-screen sticky top-0 overflow-hidden"
      style={{
        background: "#0a1628",
        borderRight: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      {/* Logo */}
      <div className="flex items-center h-14 px-4 shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        {collapsed ? (
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#266EB6" }}>
            <span className="text-white text-xs font-bold">Y</span>
          </div>
        ) : (
          <NavLogo light />
        )}
      </div>

      {/* Nav items */}
      <nav className="flex-1 overflow-y-auto py-3 space-y-0.5 px-2" aria-label="Platform navigation">
        {NAV_ITEMS.map((item) => {
          const active    = isActive(item.href);
          const hasChildren = item.children && item.children.length > 0;
          const expanded  = expandedItem === item.label;

          return (
            <div key={item.href}>
              <button
                type="button"
                onClick={() => {
                  if (hasChildren) {
                    setExpandedItem(expanded ? null : item.label);
                  }
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-150",
                  "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#266EB6]",
                  active
                    ? "text-white font-semibold"
                    : "text-white/55 hover:text-white/85 hover:bg-white/5"
                )}
                style={active ? { background: "rgba(38,110,182,0.20)", fontFamily: "var(--font-sans)" } : {}}
                aria-current={active ? "page" : undefined}
              >
                {/* Active indicator */}
                {active && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 rounded-r-sm" style={{ background: "#266EB6" }} aria-hidden="true" />
                )}

                <span className={cn("shrink-0", active ? "text-[#266EB6]" : "")}>
                  {item.icon}
                </span>

                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.1 }}
                      className="flex-1 text-left truncate font-[var(--font-sans)]"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {!collapsed && item.badge && (
                  <span className="shrink-0 px-1.5 py-0.5 rounded text-[10px] font-bold text-white" style={{ background: "#F18024" }}>
                    {item.badge}
                  </span>
                )}
              </button>

              {/* Children */}
              <AnimatePresence>
                {!collapsed && hasChildren && expanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden ml-4 mt-0.5 space-y-0.5"
                  >
                    {item.children!.map((child) => {
                      const childActive = pathname === child.href || pathname.startsWith(child.href);
                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            "flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] transition-all duration-150",
                            childActive
                              ? "text-[#266EB6] font-semibold bg-[rgba(38,110,182,0.12)]"
                              : "text-white/45 hover:text-white/75 hover:bg-white/4"
                          )}
                        >
                          <span className="w-1 h-1 rounded-full shrink-0" style={{ background: childActive ? "#266EB6" : "rgba(255,255,255,0.3)" }} />
                          {child.label}
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <div className="shrink-0 p-3" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="w-full flex items-center justify-center h-8 rounded-lg text-white/40 hover:text-white/70 hover:bg-white/6 transition-colors"
        >
          {collapsed
            ? <ChevronRight className="w-4 h-4" />
            : <><ChevronLeft className="w-4 h-4" /><span className="ml-2 text-xs">Collapse</span></>
          }
        </button>
      </div>
    </motion.aside>
  );
}
