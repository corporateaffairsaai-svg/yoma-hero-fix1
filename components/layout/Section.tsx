import { cn } from "@/lib/utils";
import type { SectionSpacing } from "@/types";

type SectionBackground = "default" | "subtle" | "muted" | "brand" | "dark";

interface SectionProps {
  children: React.ReactNode;
  spacing?: SectionSpacing;
  background?: SectionBackground;
  className?: string;
  id?: string;
  as?: React.ElementType;
  /** Adds a subtle top border line */
  bordered?: boolean;
}

const spacingMap: Record<SectionSpacing, string> = {
  none: "py-0",
  sm:   "py-12 md:py-16",
  md:   "py-16 md:py-24",
  lg:   "py-20 md:py-32",
  xl:   "py-28 md:py-40",
};

const backgroundMap: Record<SectionBackground, string> = {
  default: "bg-[var(--color-background)]",
  subtle:  "bg-[var(--color-background-subtle)]",
  muted:   "bg-[var(--color-background-muted)]",
  brand:   "bg-[var(--color-brand-950)] text-white",
  dark:    "bg-[var(--color-surface-950)] text-white",
};

/**
 * Semantic <section> with controlled vertical rhythm and background options.
 * Use `id` for anchor-link navigation.
 *
 * @example
 * <Section spacing="lg" background="subtle" id="solutions">…</Section>
 */
export default function Section({
  children,
  spacing = "lg",
  background = "default",
  className,
  id,
  as: Tag = "section",
  bordered = false,
}: SectionProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "relative w-full",
        spacingMap[spacing],
        backgroundMap[background],
        bordered && "border-t border-[var(--color-border)]",
        className
      )}
    >
      {children}
    </Tag>
  );
}
