import { cn } from "@/lib/utils";
import type { TicketStatus, TicketPriority, EscalationLevel } from "@/types/platform";

// ─── Status Badge ─────────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<TicketStatus, { label: string; classes: string }> = {
  open:        { label: "Open",        classes: "bg-[rgba(38,110,182,0.15)] text-[#266EB6] border-[rgba(38,110,182,0.35)]" },
  in_progress: { label: "In Progress", classes: "bg-[rgba(241,128,36,0.12)] text-[#F18024] border-[rgba(241,128,36,0.35)]" },
  pending:     { label: "Pending",     classes: "bg-[rgba(255,193,7,0.12)]  text-[#e6ac00] border-[rgba(255,193,7,0.35)]"  },
  resolved:    { label: "Resolved",    classes: "bg-[rgba(40,167,69,0.12)]  text-[#28a745] border-[rgba(40,167,69,0.35)]"  },
  closed:      { label: "Closed",      classes: "bg-[rgba(108,117,125,0.12)] text-[#6c757d] border-[rgba(108,117,125,0.35)]" },
  escalated:   { label: "Escalated",   classes: "bg-[rgba(220,53,69,0.12)]  text-[#dc3545] border-[rgba(220,53,69,0.35)]"  },
};

export function StatusBadge({
  status,
  className,
}: {
  status: TicketStatus;
  className?: string;
}) {
  const config = STATUS_CONFIG[status];
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold border",
        config.classes,
        className
      )}
    >
      {config.label}
    </span>
  );
}

// ─── Priority Badge ───────────────────────────────────────────────────────────

const PRIORITY_CONFIG: Record<TicketPriority, { label: string; dot: string; classes: string }> = {
  critical: { label: "Critical", dot: "bg-[#dc3545]", classes: "text-[#dc3545]" },
  high:     { label: "High",     dot: "bg-[#F18024]", classes: "text-[#F18024]" },
  medium:   { label: "Medium",   dot: "bg-[#e6ac00]", classes: "text-[#e6ac00]" },
  low:      { label: "Low",      dot: "bg-[#6c757d]", classes: "text-[#6c757d]" },
};

export function PriorityBadge({
  priority,
  className,
}: {
  priority: TicketPriority;
  className?: string;
}) {
  const config = PRIORITY_CONFIG[priority];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-[11px] font-semibold",
        config.classes,
        className
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full", config.dot)} aria-hidden="true" />
      {config.label}
    </span>
  );
}

// ─── Escalation Badge ─────────────────────────────────────────────────────────

const ESCALATION_LABELS: Record<EscalationLevel, string> = {
  0: "None",
  1: "Owner Notified",
  2: "Manager Escalated",
  3: "Dept Head Escalated",
  4: "COO Escalated",
  5: "CEO Dashboard",
};

export function EscalationBadge({
  level,
  className,
}: {
  level: EscalationLevel;
  className?: string;
}) {
  if (level === 0) return null;
  const isHigh = level >= 4;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold border",
        isHigh
          ? "bg-[rgba(220,53,69,0.15)] text-[#dc3545] border-[rgba(220,53,69,0.40)]"
          : "bg-[rgba(241,128,36,0.12)] text-[#F18024] border-[rgba(241,128,36,0.35)]",
        className
      )}
    >
      ↑ {ESCALATION_LABELS[level]}
    </span>
  );
}

// ─── Platform MetricCard ──────────────────────────────────────────────────────

interface MetricCardProps {
  label: string;
  value: string | number;
  sub?: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  icon: React.ReactNode;
  accentColor?: string;
  className?: string;
}

export function MetricCard({
  label,
  value,
  sub,
  trend,
  trendValue,
  icon,
  accentColor = "#266EB6",
  className,
}: MetricCardProps) {
  const trendColor =
    trend === "up" ? "#28a745" : trend === "down" ? "#dc3545" : "#6c757d";
  const trendSymbol = trend === "up" ? "↑" : trend === "down" ? "↓" : "→";

  return (
    <div
      className={cn(
        "flex flex-col p-5 rounded-xl border transition-all duration-200",
        "hover:shadow-[var(--shadow-md)]",
        className
      )}
      style={{
        background: "rgba(11,20,32,0.80)",
        borderColor: "rgba(255,255,255,0.08)",
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className="flex items-center justify-center w-9 h-9 rounded-lg"
          style={{ background: `${accentColor}18` }}
          aria-hidden="true"
        >
          <span style={{ color: accentColor }}>{icon}</span>
        </div>
        {trend && trendValue && (
          <span
            className="text-[11px] font-semibold"
            style={{ color: trendColor }}
            aria-label={`Trend: ${trendValue}`}
          >
            {trendSymbol} {trendValue}
          </span>
        )}
      </div>
      <p
        className="text-2xl font-bold leading-none mb-1.5"
        style={{ color: accentColor, fontFamily: "var(--font-sans)" }}
      >
        {typeof value === "number" ? value.toLocaleString("en-IN") : value}
      </p>
      <p className="text-[13px] font-medium text-white/75">{label}</p>
      {sub && <p className="text-[11px] text-white/38 mt-0.5">{sub}</p>}
    </div>
  );
}

// ─── Section Divider ──────────────────────────────────────────────────────────

export function PlatformDivider({ className }: { className?: string }) {
  return (
    <div
      className={cn("h-px", className)}
      style={{ background: "rgba(255,255,255,0.07)" }}
      role="separator"
    />
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────

export function EmptyState({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div
        className="flex items-center justify-center w-14 h-14 rounded-full mb-4"
        style={{ background: "rgba(38,110,182,0.10)" }}
        aria-hidden="true"
      >
        <span style={{ color: "#266EB6" }}>{icon}</span>
      </div>
      <h3
        className="text-base font-semibold text-white/80 mb-1"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        {title}
      </h3>
      <p className="text-sm text-white/38 max-w-xs">{description}</p>
    </div>
  );
}
