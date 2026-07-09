import { cn } from "@/lib/utils";
import Container from "./Container";
import { FadeUp } from "@/components/animations";
import Breadcrumb from "@/components/ui/Breadcrumb";
import type { BreadcrumbItem } from "@/types";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  align?: "left" | "center";
  className?: string;
  children?: React.ReactNode;
}

/**
 * Top-of-page header for all inner pages.
 * Displays a breadcrumb trail, large title, and optional subtitle.
 * Used on: About, Services, Solutions, Blog, Contact, Careers, Industries.
 *
 * @example
 * <PageHeader
 *   title="About YOMA"
 *   subtitle="Transforming workforce management across Asia-Pacific."
 *   breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
 * />
 */
export default function PageHeader({
  title,
  subtitle,
  breadcrumbs,
  align = "left",
  className,
  children,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        "relative pt-32 pb-16 md:pt-40 md:pb-20",
        "border-b border-[var(--color-border)]",
        "bg-[var(--color-background-subtle)]",
        className
      )}
    >
      {/* Subtle gradient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-[var(--color-brand-500)] opacity-[0.04] blur-3xl" />
      </div>

      <Container>
        <div
          className={cn(
            "relative z-10",
            align === "center" && "text-center"
          )}
        >
          {breadcrumbs && breadcrumbs.length > 0 && (
            <FadeUp delay={0}>
              <Breadcrumb items={breadcrumbs} className="mb-6" />
            </FadeUp>
          )}

          <FadeUp delay={0.05}>
            <h1
              className={cn(
                "text-4xl md:text-5xl lg:text-6xl font-bold",
                "font-[var(--font-sans)]",
                "tracking-tight leading-tight",
                "text-[var(--color-foreground)]"
              )}
            >
              {title}
            </h1>
          </FadeUp>

          {subtitle && (
            <FadeUp delay={0.1}>
              <p
                className={cn(
                  "mt-4 text-lg md:text-xl",
                  "text-[var(--color-foreground-muted)]",
                  "max-w-2xl leading-relaxed",
                  align === "center" && "mx-auto"
                )}
              >
                {subtitle}
              </p>
            </FadeUp>
          )}

          {children && (
            <FadeUp delay={0.15}>
              <div className="mt-8">{children}</div>
            </FadeUp>
          )}
        </div>
      </Container>
    </header>
  );
}
