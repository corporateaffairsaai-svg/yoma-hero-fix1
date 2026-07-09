import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import type { ServiceCardData } from "@/types";

interface ServiceCardProps {
  data: ServiceCardData;
  className?: string;
  /** Renders a larger, more prominent version */
  featured?: boolean;
}

/**
 * Displays a single service or solution with icon, title, description, and a
 * link arrow. Used in the Solutions and Services grid sections.
 *
 * @example
 * <ServiceCard data={{ icon: <HrIcon />, title: "HR Management",
 *   description: "...", href: "/solutions/hr" }} />
 */
export default function ServiceCard({
  data,
  className,
  featured = false,
}: ServiceCardProps) {
  const { icon, title, description, href, tags } = data;

  return (
    <Link
      href={href}
      className={cn(
        "group relative flex flex-col",
        "p-6 md:p-7",
        "bg-[var(--color-background)]",
        "border border-[var(--color-border)]",
        "rounded-[var(--radius-2xl)]",
        "shadow-[var(--shadow-card)]",
        "transition-all duration-[var(--duration-slow)]",
        "hover:shadow-[var(--shadow-card-hover)]",
        "hover:-translate-y-1",
        "hover:border-[var(--color-brand-200)]",
        "dark:hover:border-[var(--color-brand-800)]",
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-[var(--color-brand-500)] focus-visible:ring-offset-2",
        featured && "lg:col-span-2",
        className
      )}
      aria-label={`${title} — learn more`}
    >
      {/* Icon container */}
      <div
        className={cn(
          "mb-5 inline-flex items-center justify-center",
          "w-12 h-12 rounded-[var(--radius-xl)]",
          "bg-[var(--color-brand-50)] text-[var(--color-brand-500)]",
          "dark:bg-[var(--color-brand-950)] dark:text-[var(--color-brand-400)]",
          "transition-colors duration-[var(--duration-base)]",
          "group-hover:bg-[var(--color-brand-500)] group-hover:text-white",
          "dark:group-hover:bg-[var(--color-brand-500)]"
        )}
        aria-hidden="true"
      >
        {icon}
      </div>

      {/* Content */}
      <h3 className="mb-2 text-lg font-semibold font-[var(--font-sans)] text-[var(--color-foreground)] leading-snug">
        {title}
      </h3>
      <p className="flex-1 text-sm text-[var(--color-foreground-muted)] leading-relaxed">
        {description}
      </p>

      {/* Tags */}
      {tags && tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2" aria-label="Related tags">
          {tags.map((tag) => (
            <Badge key={tag} variant="muted">
              {tag}
            </Badge>
          ))}
        </div>
      )}

      {/* Arrow link indicator */}
      <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-[var(--color-brand-500)]">
        <span>Learn more</span>
        <ArrowRight
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
