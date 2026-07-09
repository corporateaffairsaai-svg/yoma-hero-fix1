import { cn } from "@/lib/utils";

interface DividerProps {
  label?: string;
  className?: string;
  /** Decorative gradient line instead of plain border */
  gradient?: boolean;
}

/**
 * Horizontal rule divider.
 * With `label`, renders a centred text label between two lines.
 * With `gradient`, renders a brand gradient line.
 *
 * @example
 * <Divider />
 * <Divider label="or" />
 * <Divider gradient />
 */
export default function Divider({ label, className, gradient = false }: DividerProps) {
  if (label) {
    return (
      <div
        role="separator"
        aria-label={label}
        className={cn("flex items-center gap-4", className)}
      >
        <span className="flex-1 h-px bg-[var(--color-border)]" />
        <span className="text-xs font-medium text-[var(--color-foreground-subtle)] uppercase tracking-wider">
          {label}
        </span>
        <span className="flex-1 h-px bg-[var(--color-border)]" />
      </div>
    );
  }

  return (
    <hr
      role="separator"
      className={cn(
        "w-full h-px border-0",
        gradient
          ? "bg-gradient-to-r from-transparent via-[var(--color-brand-300)] to-transparent dark:via-[var(--color-brand-700)]"
          : "bg-[var(--color-border)]",
        className
      )}
    />
  );
}
