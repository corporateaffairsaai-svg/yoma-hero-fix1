import Link from "next/link";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import type { PricingCardData } from "@/types";

interface PricingCardProps {
  data: PricingCardData;
  className?: string;
}

/**
 * Pricing tier card with feature checklist and a primary CTA.
 * The `isFeatured` flag renders it with a brand accent border and glow.
 *
 * @example
 * <PricingCard data={{ name: "Enterprise", price: "Custom",
 *   features: [...], ctaLabel: "Contact Sales", isFeatured: true }} />
 */
export default function PricingCard({ data, className }: PricingCardProps) {
  const {
    name,
    price,
    period,
    description,
    features,
    ctaLabel,
    ctaHref,
    isFeatured,
    badge,
  } = data;

  return (
    <article
      className={cn(
        "relative flex flex-col",
        "p-7 md:p-8",
        "bg-[var(--color-background)]",
        "border-2 rounded-[var(--radius-2xl)]",
        "transition-all duration-[var(--duration-slow)]",
        isFeatured
          ? "border-[var(--color-brand-500)] shadow-[var(--shadow-glow-brand)]"
          : "border-[var(--color-border)] shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-lg)]",
        className
      )}
    >
      {/* Popular ribbon */}
      {isFeatured && (
        <div
          aria-hidden="true"
          className={cn(
            "absolute -top-px left-1/2 -translate-x-1/2",
            "px-4 py-1 rounded-b-[var(--radius-lg)]",
            "bg-[var(--color-brand-500)] text-white",
            "text-xs font-semibold"
          )}
        >
          Most Popular
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between gap-3 mb-2">
          <h3 className="text-lg font-bold font-[var(--font-sans)] text-[var(--color-foreground)]">
            {name}
          </h3>
          {badge && <Badge variant="brand">{badge}</Badge>}
        </div>
        <p className="text-sm text-[var(--color-foreground-muted)] leading-relaxed">
          {description}
        </p>
      </div>

      {/* Price */}
      <div className="mb-7 pb-7 border-b border-[var(--color-border)]">
        <div className="flex items-end gap-1.5">
          <span className="text-4xl font-bold font-[var(--font-sans)] text-[var(--color-foreground)] tracking-tight">
            {price}
          </span>
          {period && (
            <span className="mb-1 text-sm text-[var(--color-foreground-subtle)]">
              /{period}
            </span>
          )}
        </div>
      </div>

      {/* Feature list */}
      <ul
        className="flex-1 space-y-3 mb-8"
        aria-label={`Features included in ${name} plan`}
      >
        {features.map((feat, idx) => (
          <li key={idx} className="flex items-start gap-2.5">
            {feat.included ? (
              <Check
                className="mt-0.5 w-4 h-4 shrink-0 text-[var(--color-success-500)]"
                aria-label="Included"
              />
            ) : (
              <X
                className="mt-0.5 w-4 h-4 shrink-0 text-[var(--color-foreground-subtle)]"
                aria-label="Not included"
              />
            )}
            <span
              className={cn(
                "text-sm leading-snug",
                feat.included
                  ? "text-[var(--color-foreground)]"
                  : "text-[var(--color-foreground-subtle)] line-through"
              )}
            >
              {feat.text}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Button
        asChild
        variant={isFeatured ? "primary" : "outline"}
        size="lg"
        className="w-full"
      >
        <Link href={ctaHref}>{ctaLabel}</Link>
      </Button>
    </article>
  );
}
