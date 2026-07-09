import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { StatisticCardData } from "@/types";

interface StatisticCardProps {
  data: StatisticCardData;
  className?: string;
}

/**
 * Displays a key metric with optional trend indicator.
 * Used in homepage social proof and About page stats sections.
 *
 * @example
 * <StatisticCard data={{ value: "98%", label: "Client retention",
 *   trend: "up", trendValue: "+3% YoY" }} />
 */
export default function StatisticCard({ data, className }: StatisticCardProps) {
  const { value, label, description, trend, trendValue } = data;

  const trendConfig = {
    up:      { icon: TrendingUp,   color: "text-[var(--color-success-500)]" },
    down:    { icon: TrendingDown, color: "text-[var(--color-danger-500)]"  },
    neutral: { icon: Minus,        color: "text-[var(--color-foreground-subtle)]" },
  };

  const TrendIcon  = trend ? trendConfig[trend].icon  : null;
  const trendColor = trend ? trendConfig[trend].color : "";

  return (
    <div
      className={cn(
        "flex flex-col",
        "p-6 md:p-7",
        "bg-[var(--color-background)]",
        "border border-[var(--color-border)]",
        "rounded-[var(--radius-2xl)]",
        "shadow-[var(--shadow-card)]",
        className
      )}
    >
      {/* Value */}
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "text-4xl md:text-5xl font-bold",
            "font-[var(--font-sans)]",
            "tracking-tight",
            "gradient-brand-text"
          )}
          aria-label={`${value} — ${label}`}
        >
          {value}
        </span>

        {/* Trend badge */}
        {TrendIcon && trendValue && (
          <span
            className={cn(
              "inline-flex items-center gap-1",
              "text-xs font-semibold",
              trendColor
            )}
            aria-label={`Trend: ${trendValue}`}
          >
            <TrendIcon className="w-4 h-4" aria-hidden="true" />
            {trendValue}
          </span>
        )}
      </div>

      {/* Label */}
      <p className="mt-2 text-base font-semibold text-[var(--color-foreground)] font-[var(--font-sans)]">
        {label}
      </p>

      {/* Description */}
      {description && (
        <p className="mt-1 text-sm text-[var(--color-foreground-muted)] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
