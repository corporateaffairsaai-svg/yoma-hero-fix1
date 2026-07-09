import { cn } from "@/lib/utils";

// ─── Shared prop interface ─────────────────────────────────────────────────

interface TypographyProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
  /** Applies the brand gradient fill */
  gradient?: boolean;
  /** Renders a balance-wrapped element for better line breaks */
  balance?: boolean;
}

// ─── HeroTitle ────────────────────────────────────────────────────────────────

/**
 * The largest text on any page — homepage hero only.
 * Uses Plus Jakarta Sans at display weight.
 *
 * @example <HeroTitle gradient>AI-Powered HR Solutions</HeroTitle>
 */
export function HeroTitle({
  children,
  className,
  as: Tag = "h1",
  gradient = false,
  balance = true,
}: TypographyProps) {
  return (
    <Tag
      className={cn(
        "font-[var(--font-sans)] font-bold",
        "text-5xl sm:text-6xl md:text-7xl lg:text-8xl",
        "tracking-[-0.04em] leading-[1.05]",
        balance && "text-balance",
        gradient
          ? "gradient-brand-text"
          : "text-[var(--color-foreground)]",
        className
      )}
    >
      {children}
    </Tag>
  );
}

// ─── PageTitle ────────────────────────────────────────────────────────────────

/**
 * H1 for inner pages (About, Services, etc.).
 * Rendered inside PageHeader.
 *
 * @example <PageTitle>About YOMA Business Solutions</PageTitle>
 */
export function PageTitle({
  children,
  className,
  as: Tag = "h1",
  gradient = false,
  balance = true,
}: TypographyProps) {
  return (
    <Tag
      className={cn(
        "font-[var(--font-sans)] font-bold",
        "text-4xl md:text-5xl lg:text-6xl",
        "tracking-[-0.03em] leading-[1.1]",
        balance && "text-balance",
        gradient
          ? "gradient-brand-text"
          : "text-[var(--color-foreground)]",
        className
      )}
    >
      {children}
    </Tag>
  );
}

// ─── SectionTitle ─────────────────────────────────────────────────────────────

/**
 * H2 for section headings — the primary label of a content block.
 *
 * @example <SectionTitle>Everything your team needs</SectionTitle>
 */
export function SectionTitle({
  children,
  className,
  as: Tag = "h2",
  gradient = false,
  balance = true,
}: TypographyProps) {
  return (
    <Tag
      className={cn(
        "font-[var(--font-sans)] font-bold",
        "text-3xl md:text-4xl lg:text-5xl",
        "tracking-[-0.02em] leading-[1.15]",
        balance && "text-balance",
        gradient
          ? "gradient-brand-text"
          : "text-[var(--color-foreground)]",
        className
      )}
    >
      {children}
    </Tag>
  );
}

// ─── Subtitle ─────────────────────────────────────────────────────────────────

/**
 * Muted descriptive text below a title — 1–3 sentences max.
 *
 * @example
 * <Subtitle>
 *   Manage payroll, compliance, and people data in one intelligent platform.
 * </Subtitle>
 */
export function Subtitle({
  children,
  className,
  as: Tag = "p",
}: TypographyProps) {
  return (
    <Tag
      className={cn(
        "text-base md:text-lg lg:text-xl",
        "font-[var(--font-body)] font-normal",
        "text-[var(--color-foreground-muted)]",
        "leading-relaxed",
        className
      )}
    >
      {children}
    </Tag>
  );
}

// ─── BodyText ─────────────────────────────────────────────────────────────────

/**
 * Standard paragraph text for long-form content (blog, about, services).
 *
 * @example
 * <BodyText>
 *   YOMA Business Solutions was founded with a clear mission: make enterprise
 *   HR technology accessible to every organisation.
 * </BodyText>
 */
export function BodyText({
  children,
  className,
  as: Tag = "p",
}: TypographyProps) {
  return (
    <Tag
      className={cn(
        "text-base",
        "font-[var(--font-body)] font-normal",
        "text-[var(--color-foreground)]",
        "leading-[1.75]",
        className
      )}
    >
      {children}
    </Tag>
  );
}

// ─── Caption ──────────────────────────────────────────────────────────────────

/**
 * Small helper text: image captions, footnotes, card meta.
 *
 * @example <Caption>Published June 2024 · 5 min read</Caption>
 */
export function Caption({
  children,
  className,
  as: Tag = "span",
}: TypographyProps) {
  return (
    <Tag
      className={cn(
        "text-xs md:text-sm",
        "font-[var(--font-body)] font-normal",
        "text-[var(--color-foreground-subtle)]",
        "leading-normal",
        className
      )}
    >
      {children}
    </Tag>
  );
}

// ─── Eyebrow ──────────────────────────────────────────────────────────────────

/**
 * All-caps label above section headings.
 *
 * @example <Eyebrow>Our Platform</Eyebrow>
 */
export function Eyebrow({
  children,
  className,
  as: Tag = "span",
}: TypographyProps) {
  return (
    <Tag
      className={cn(
        "block text-xs font-semibold uppercase tracking-[0.12em]",
        "text-[var(--color-brand-500)]",
        className
      )}
    >
      {children}
    </Tag>
  );
}
