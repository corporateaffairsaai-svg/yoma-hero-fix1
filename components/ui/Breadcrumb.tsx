import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BreadcrumbItem } from "@/types";

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
  /** Show a home icon as the first crumb */
  showHome?: boolean;
}

/**
 * Accessible breadcrumb navigation (aria-label="Breadcrumb", aria-current="page").
 * Used inside PageHeader on every inner page.
 *
 * @example
 * <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />
 */
export default function Breadcrumb({
  items,
  className,
  showHome = true,
}: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex", className)}>
      <ol className="flex items-center gap-1.5 flex-wrap" role="list">
        {showHome && (
          <li className="flex items-center gap-1.5">
            <Link
              href="/"
              aria-label="Home"
              className={cn(
                "flex items-center",
                "text-[var(--color-foreground-subtle)]",
                "hover:text-[var(--color-brand-500)]",
                "transition-colors duration-150"
              )}
            >
              <Home className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            {items.length > 0 && (
              <ChevronRight
                className="w-3.5 h-3.5 text-[var(--color-foreground-subtle)]"
                aria-hidden="true"
              />
            )}
          </li>
        )}

        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={index} className="flex items-center gap-1.5">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={cn(
                    "text-xs font-medium",
                    "text-[var(--color-foreground-subtle)]",
                    "hover:text-[var(--color-brand-500)]",
                    "transition-colors duration-150"
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={cn(
                    "text-xs font-medium",
                    isLast
                      ? "text-[var(--color-foreground)]"
                      : "text-[var(--color-foreground-subtle)]"
                  )}
                >
                  {item.label}
                </span>
              )}

              {!isLast && (
                <ChevronRight
                  className="w-3.5 h-3.5 text-[var(--color-foreground-subtle)]"
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
