import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { IndustryCardData } from "@/types";

interface IndustryCardProps {
  data: IndustryCardData;
  className?: string;
}

/**
 * Compact card representing an industry vertical YOMA serves.
 * Optionally displays a key statistic for social proof.
 *
 * @example
 * <IndustryCard data={{ icon: <BuildingIcon />, title: "Banking",
 *   description: "...", href: "/industries/banking",
 *   stat: "200+", statLabel: "institutions" }} />
 */
export default function IndustryCard({ data, className }: IndustryCardProps) {
  const { icon, title, description, href, stat, statLabel } = data;

  return (
    <Link
      href={href}
      className={cn(
        "group relative flex flex-col gap-4",
        "p-6",
        "bg-[var(--color-background-subtle)]",
        "border border-[var(--color-border)]",
        "rounded-[var(--radius-2xl)]",
        "transition-all duration-[var(--duration-slow)]",
        "hover:bg-[var(--color-background)]",
        "hover:border-[var(--color-brand-200)]",
        "dark:hover:border-[var(--color-brand-800)]",
        "hover:shadow-[var(--shadow-md)]",
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-[var(--color-brand-500)] focus-visible:ring-offset-2",
        className
      )}
      aria-label={`${title} industry — learn more`}
    >
      {/* Top row */}
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "flex items-center justify-center w-10 h-10",
            "rounded-[var(--radius-lg)]",
            "bg-[var(--color-background-muted)]",
            "text-[var(--color-brand-500)]",
            "dark:bg-[var(--color-surface-800)]",
            "transition-colors duration-[var(--duration-base)]",
            "group-hover:bg-[var(--color-brand-500)] group-hover:text-white"
          )}
          aria-hidden="true"
        >
          {icon}
        </span>

        <ArrowUpRight
          className="w-4 h-4 text-[var(--color-foreground-subtle)] opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:text-[var(--color-brand-500)]"
          aria-hidden="true"
        />
      </div>

      {/* Text */}
      <div>
        <h3 className="mb-1.5 text-base font-semibold font-[var(--font-sans)] text-[var(--color-foreground)]">
          {title}
        </h3>
        <p className="text-sm text-[var(--color-foreground-muted)] leading-relaxed line-clamp-2">
          {description}
        </p>
      </div>

      {/* Optional stat */}
      {stat && (
        <div className="mt-auto pt-3 border-t border-[var(--color-border)]">
          <span className="text-2xl font-bold font-[var(--font-sans)] text-[var(--color-foreground)]">
            {stat}
          </span>
          {statLabel && (
            <span className="ml-1.5 text-xs text-[var(--color-foreground-subtle)]">
              {statLabel}
            </span>
          )}
        </div>
      )}
    </Link>
  );
}
