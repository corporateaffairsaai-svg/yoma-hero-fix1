"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

// ─── OptimizedImage ───────────────────────────────────────────────────────────

interface OptimizedImageProps extends Omit<ImageProps, "alt"> {
  alt: string;
  /** Aspect ratio as a Tailwind class, e.g. "aspect-video" */
  aspectRatio?: string;
  /** Wrapping div className */
  containerClassName?: string;
}

/**
 * Next.js Image with a built-in loading shimmer and graceful error fallback.
 * Always requires an explicit `alt` prop (no empty strings).
 *
 * @example
 * <OptimizedImage src="/team/ceo.jpg" alt="Photo of Alex Yoma"
 *   width={800} height={600} aspectRatio="aspect-[4/3]" />
 */
export function OptimizedImage({
  src,
  alt,
  aspectRatio,
  containerClassName,
  className,
  ...props
}: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[var(--color-background-muted)]",
        aspectRatio,
        containerClassName
      )}
    >
      {hasError ? (
        <ImagePlaceholder label={alt} />
      ) : (
        <Image
          src={src}
          alt={alt}
          className={cn(
            "object-cover transition-opacity duration-500",
            isLoading ? "opacity-0" : "opacity-100",
            className
          )}
          onLoad={() => setIsLoading(false)}
          onError={() => setHasError(true)}
          {...props}
        />
      )}

      {/* Shimmer skeleton */}
      {isLoading && !hasError && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-r from-[var(--color-background-muted)] via-[var(--color-background-subtle)] to-[var(--color-background-muted)]"
        />
      )}
    </div>
  );
}

// ─── ImagePlaceholder ─────────────────────────────────────────────────────────

interface ImagePlaceholderProps {
  label?: string;
  className?: string;
  aspectRatio?: string;
}

/**
 * Decorative placeholder for missing or loading images.
 *
 * @example
 * <ImagePlaceholder label="Team photo" aspectRatio="aspect-video" />
 */
export function ImagePlaceholder({
  label,
  className,
  aspectRatio,
}: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label ?? "Image placeholder"}
      className={cn(
        "flex items-center justify-center",
        "bg-[var(--color-background-muted)]",
        "border border-[var(--color-border)]",
        "rounded-[var(--radius-lg)]",
        aspectRatio ?? "w-full h-full",
        className
      )}
    >
      <div className="flex flex-col items-center gap-2 p-6 text-center">
        <svg
          className="w-8 h-8 text-[var(--color-surface-300)]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M7.5 8.25h.007v.008H7.5V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        {label && (
          <span className="text-xs text-[var(--color-foreground-subtle)]">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}

// ─── LazyImage ────────────────────────────────────────────────────────────────

interface LazyImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Thin wrapper that always sets loading="lazy" and sizes for performance.
 * Use for below-fold images where the full OptimizedImage shimmer is unnecessary.
 *
 * @example
 * <LazyImage src="/blog/cover.jpg" alt="Article cover" width={800} height={450} />
 */
export function LazyImage({
  src,
  alt,
  width,
  height,
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
}: LazyImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      sizes={sizes}
      className={cn("object-cover", className)}
    />
  );
}
