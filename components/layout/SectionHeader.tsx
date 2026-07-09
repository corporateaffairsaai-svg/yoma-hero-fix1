import { cn } from "@/lib/utils";
import { FadeUp } from "@/components/animations";
import type { SectionHeaderData } from "@/types";

interface SectionHeaderProps extends SectionHeaderData {
  className?: string;
  /** Constrain the subtitle to a narrower width for readability */
  narrow?: boolean;
}

/**
 * Standardised section opener: eyebrow label → heading → subtitle.
 * Used at the top of every content section on every page.
 *
 * @example
 * <SectionHeader
 *   eyebrow="Our Solutions"
 *   title="Everything your workforce needs"
 *   subtitle="A unified platform for HR, payroll, and talent management."
 *   align="center"
 * />
 */
export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  narrow = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "space-y-4",
        align === "center" && "text-center",
        align === "right" && "text-right",
        className
      )}
    >
      {eyebrow && (
        <FadeUp delay={0}>
          <span
            className={cn(
              "inline-flex items-center gap-2",
              "text-xs font-semibold uppercase tracking-[0.12em]",
              "text-[var(--color-brand-500)]",
              align === "center" && "justify-center"
            )}
          >
            <span
              aria-hidden="true"
              className="w-6 h-px bg-[var(--color-brand-500)] opacity-60"
            />
            {eyebrow}
            <span
              aria-hidden="true"
              className="w-6 h-px bg-[var(--color-brand-500)] opacity-60"
            />
          </span>
        </FadeUp>
      )}

      <FadeUp delay={0.05}>
        <h2
          className={cn(
            "text-3xl md:text-4xl lg:text-5xl font-bold",
            "font-[var(--font-sans)]",
            "tracking-tight leading-tight",
            "text-[var(--color-foreground)]"
          )}
        >
          {title}
        </h2>
      </FadeUp>

      {subtitle && (
        <FadeUp delay={0.1}>
          <p
            className={cn(
              "text-base md:text-lg",
              "text-[var(--color-foreground-muted)]",
              "leading-relaxed",
              narrow ? "max-w-xl" : "max-w-2xl",
              align === "center" && "mx-auto"
            )}
          >
            {subtitle}
          </p>
        </FadeUp>
      )}
    </div>
  );
}
