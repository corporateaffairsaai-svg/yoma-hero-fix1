import Image from "next/image";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TestimonialCardData } from "@/types";

interface TestimonialCardProps {
  data: TestimonialCardData;
  className?: string;
}

/**
 * Customer testimonial card with quote, author identity, and optional star rating.
 * Used in the social proof / testimonials section.
 *
 * @example
 * <TestimonialCard data={{ quote: "YOMA transformed our payroll...",
 *   author: "Sarah Chen", role: "CHRO", company: "AsiaCorp", rating: 5 }} />
 */
export default function TestimonialCard({
  data,
  className,
}: TestimonialCardProps) {
  const { quote, author, role, company, avatarUrl, rating } = data;

  return (
    <figure
      className={cn(
        "flex flex-col gap-5",
        "p-7",
        "bg-[var(--color-background)]",
        "border border-[var(--color-border)]",
        "rounded-[var(--radius-2xl)]",
        "shadow-[var(--shadow-card)]",
        className
      )}
    >
      {/* Star rating */}
      {rating !== undefined && (
        <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={cn(
                "w-4 h-4",
                i < rating
                  ? "fill-[var(--color-warning-500)] text-[var(--color-warning-500)]"
                  : "fill-transparent text-[var(--color-surface-300)]"
              )}
              aria-hidden="true"
            />
          ))}
        </div>
      )}

      {/* Opening quote mark */}
      <blockquote className="flex-1">
        <p className="text-base text-[var(--color-foreground)] leading-relaxed font-[var(--font-body)]">
          &ldquo;{quote}&rdquo;
        </p>
      </blockquote>

      {/* Author */}
      <figcaption className="flex items-center gap-3 pt-4 border-t border-[var(--color-border)]">
        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt={`Photo of ${author}`}
            width={40}
            height={40}
            className="rounded-full object-cover shrink-0"
          />
        ) : (
          /* Fallback initials avatar */
          <span
            aria-hidden="true"
            className={cn(
              "inline-flex items-center justify-center",
              "w-10 h-10 rounded-full shrink-0",
              "bg-[var(--color-brand-100)] text-[var(--color-brand-700)]",
              "dark:bg-[var(--color-brand-900)] dark:text-[var(--color-brand-300)]",
              "text-sm font-semibold"
            )}
          >
            {author
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </span>
        )}

        <div>
          <p className="text-sm font-semibold text-[var(--color-foreground)]">
            {author}
          </p>
          <p className="text-xs text-[var(--color-foreground-subtle)]">
            {role}
            {company ? `, ${company}` : ""}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}
