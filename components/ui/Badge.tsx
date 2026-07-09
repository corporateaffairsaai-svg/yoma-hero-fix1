import { cn } from "@/lib/utils";
import { Sparkles, Zap, Star } from "lucide-react";

// ─── Base Badge ───────────────────────────────────────────────────────────────

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

function BadgeBase({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5",
        "px-2.5 py-1",
        "text-xs font-semibold",
        "rounded-[var(--radius-pill)]",
        "border",
        "whitespace-nowrap",
        className
      )}
    >
      {children}
    </span>
  );
}

// ─── AI Badge ─────────────────────────────────────────────────────────────────

/**
 * Signals AI-powered features or content.
 * Used on cards, headings, and feature callouts.
 */
export function AiBadge({ className }: { className?: string }) {
  return (
    <BadgeBase
      className={cn(
        "bg-gradient-to-r from-[var(--color-brand-50)] to-[var(--color-accent-50)]",
        "border-[var(--color-brand-200)]",
        "text-[var(--color-brand-700)]",
        "dark:from-[var(--color-brand-950)] dark:to-[var(--color-surface-900)]",
        "dark:border-[var(--color-brand-800)] dark:text-[var(--color-brand-300)]",
        className
      )}
    >
      <Sparkles className="w-3 h-3" aria-hidden="true" />
      AI‑Powered
    </BadgeBase>
  );
}

// ─── New Badge ────────────────────────────────────────────────────────────────

/**
 * Highlights new features, products, or blog posts.
 */
export function NewBadge({ className }: { className?: string }) {
  return (
    <BadgeBase
      className={cn(
        "bg-[var(--color-success-500)] bg-opacity-10",
        "border-[var(--color-success-500)] border-opacity-30",
        "text-[var(--color-success-600)]",
        "dark:text-[#F7941D]",
        className
      )}
    >
      <Zap className="w-3 h-3" aria-hidden="true" />
      New
    </BadgeBase>
  );
}

// ─── Featured Badge ───────────────────────────────────────────────────────────

/**
 * Marks featured or recommended items in card grids.
 */
export function FeaturedBadge({ className }: { className?: string }) {
  return (
    <BadgeBase
      className={cn(
        "bg-[var(--color-warning-500)] bg-opacity-10",
        "border-[var(--color-warning-500)] border-opacity-30",
        "text-[var(--color-warning-600)]",
        "dark:text-[#fbbf24]",
        className
      )}
    >
      <Star className="w-3 h-3" aria-hidden="true" />
      Featured
    </BadgeBase>
  );
}

// ─── Generic Badge ────────────────────────────────────────────────────────────

type BadgeVariant = "default" | "brand" | "success" | "warning" | "danger" | "muted";

interface GenericBadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-[var(--color-background-muted)] border-[var(--color-border)] text-[var(--color-foreground-muted)]",
  brand:   "bg-[var(--color-brand-50)] border-[var(--color-brand-200)] text-[var(--color-brand-700)] dark:bg-[var(--color-brand-950)] dark:border-[var(--color-brand-800)] dark:text-[var(--color-brand-300)]",
  success: "bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-950 dark:border-blue-800 dark:text-blue-300",
  warning: "bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-950 dark:border-amber-800 dark:text-amber-300",
  danger:  "bg-red-50 border-red-200 text-red-700 dark:bg-red-950 dark:border-red-800 dark:text-red-300",
  muted:   "bg-transparent border-[var(--color-border)] text-[var(--color-foreground-subtle)]",
};

/**
 * Flexible badge for categories, tags, and status labels.
 */
export function Badge({
  children,
  variant = "default",
  className,
}: GenericBadgeProps) {
  return (
    <BadgeBase className={cn(variantStyles[variant], className)}>
      {children}
    </BadgeBase>
  );
}
