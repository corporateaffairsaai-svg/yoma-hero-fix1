import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils/format";
import type { BlogCardData } from "@/types";

interface BlogCardProps {
  data: BlogCardData;
  className?: string;
  /** Renders a horizontal layout (image left, content right) */
  horizontal?: boolean;
  /** Used for the featured first post */
  featured?: boolean;
}

/**
 * Blog article preview card.
 * Three layout modes: vertical (default), horizontal, and featured.
 *
 * @example
 * <BlogCard data={{ title: "...", slug: "...", ... }} />
 * <BlogCard data={{ ... }} horizontal />
 * <BlogCard data={{ ... }} featured />
 */
export default function BlogCard({
  data,
  className,
  horizontal = false,
  featured = false,
}: BlogCardProps) {
  const { title, excerpt, slug, coverUrl, author, publishedAt, readTime, category } = data;

  return (
    <Link
      href={`/blog/${slug}`}
      className={cn(
        "group flex overflow-hidden",
        "bg-[var(--color-background)]",
        "border border-[var(--color-border)]",
        "rounded-[var(--radius-2xl)]",
        "shadow-[var(--shadow-card)]",
        "transition-all duration-[var(--duration-slow)]",
        "hover:shadow-[var(--shadow-card-hover)]",
        "hover:-translate-y-0.5",
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-[var(--color-brand-500)] focus-visible:ring-offset-2",
        horizontal ? "flex-row" : "flex-col",
        featured && "lg:flex-row",
        className
      )}
      aria-label={`Read article: ${title}`}
    >
      {/* Cover image */}
      {coverUrl && (
        <div
          className={cn(
            "relative shrink-0 overflow-hidden bg-[var(--color-background-muted)]",
            horizontal
              ? "w-48 md:w-56"
              : featured
              ? "lg:w-1/2 aspect-video"
              : "aspect-video w-full"
          )}
        >
          <Image
            src={coverUrl}
            alt={`Cover image for ${title}`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes={
              horizontal
                ? "224px"
                : featured
                ? "(max-width: 1024px) 100vw, 50vw"
                : "(max-width: 768px) 100vw, 33vw"
            }
          />
        </div>
      )}

      {/* Content */}
      <div
        className={cn(
          "flex flex-col flex-1",
          "p-6",
          featured && "lg:p-8"
        )}
      >
        {/* Category badge */}
        <div className="mb-3">
          <Badge variant="brand">{category}</Badge>
        </div>

        {/* Title */}
        <h3
          className={cn(
            "font-[var(--font-sans)] font-semibold",
            "text-[var(--color-foreground)]",
            "leading-snug",
            "group-hover:text-[var(--color-brand-500)]",
            "transition-colors duration-150",
            featured ? "text-xl md:text-2xl" : "text-base md:text-lg"
          )}
        >
          {title}
        </h3>

        {/* Excerpt */}
        <p
          className={cn(
            "mt-2 text-sm text-[var(--color-foreground-muted)]",
            "leading-relaxed",
            featured ? "line-clamp-3" : "line-clamp-2"
          )}
        >
          {excerpt}
        </p>

        {/* Meta */}
        <div className="mt-auto pt-4 flex items-center justify-between gap-3 text-xs text-[var(--color-foreground-subtle)]">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <User className="w-3 h-3" aria-hidden="true" />
              {author}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" aria-hidden="true" />
              {readTime}
            </span>
          </div>
          <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
        </div>

        {/* CTA */}
        <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-[var(--color-brand-500)]">
          Read article
          <ArrowRight
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}
