import Link from "next/link";
import { cn } from "@/lib/utils";
import { FOOTER_NAV } from "@/lib/constants/site";

interface FooterNavProps {
  className?: string;
}

interface NavColumn {
  heading: string;
  links: { label: string; href: string; badge?: string }[];
}

const COLUMNS: NavColumn[] = [
  { heading: "Solutions", links: FOOTER_NAV.solutions },
  { heading: "Services",  links: FOOTER_NAV.services  },
  { heading: "Company",   links: FOOTER_NAV.company   },
  { heading: "Legal",     links: FOOTER_NAV.legal      },
];

/**
 * FooterNav
 * Four-column link grid for the site footer.
 * Collapses to a 2×2 grid on mobile.
 */
export default function FooterNav({ className }: FooterNavProps) {
  return (
    <nav
      aria-label="Footer navigation"
      className={cn(
        "grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-10",
        className
      )}
    >
      {COLUMNS.map((col) => (
        <div key={col.heading}>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-surface-400)]">
            {col.heading}
          </h3>
          <ul className="space-y-2.5" role="list">
            {col.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "group inline-flex items-center gap-1.5",
                    "text-sm text-[var(--color-surface-400)]",
                    "hover:text-white",
                    "transition-colors duration-[var(--duration-fast)]",
                    "focus-visible:outline-none focus-visible:rounded-sm",
                    "focus-visible:ring-2 focus-visible:ring-[var(--color-brand-400)]"
                  )}
                >
                  <span className="w-0 group-hover:w-2 overflow-hidden transition-all duration-200">
                    <span className="block w-1.5 h-1.5 rounded-full bg-[var(--color-brand-400)]" aria-hidden="true" />
                  </span>
                  {link.label}
                  {link.badge && (
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[var(--color-brand-500)] text-white leading-none">
                      {link.badge}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
