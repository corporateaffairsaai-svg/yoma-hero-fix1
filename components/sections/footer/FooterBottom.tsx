import Link from "next/link";
import { Shield, Award } from "lucide-react";
import { cn } from "@/lib/utils";

interface FooterBottomProps {
  className?: string;
}

const currentYear = new Date().getFullYear();

const LEGAL_LINKS = [
  { label: "Privacy Policy",  href: "/privacy"  },
  { label: "Terms of Service", href: "/terms"   },
  { label: "Cookie Policy",   href: "/cookies"  },
];

const CERTIFICATIONS = [
  { icon: Shield, label: "ISO 27001 Certified" },
  { icon: Award,  label: "NASSCOM Member"      },
];

/**
 * FooterBottom
 * Copyright bar with legal links, certifications, and Made in India marker.
 */
export default function FooterBottom({ className }: FooterBottomProps) {
  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row items-center justify-between gap-4",
        "pt-6 border-t border-[var(--color-surface-800)]",
        className
      )}
    >
      {/* Left: copyright + legal */}
      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1">
        <span className="text-xs text-[var(--color-surface-600)]">
          &copy; {currentYear} YOMA Business Solutions. All rights reserved.
        </span>
        {LEGAL_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "text-xs text-[var(--color-surface-600)]",
              "hover:text-[var(--color-surface-400)]",
              "transition-colors duration-[var(--duration-fast)]",
              "focus-visible:outline-none focus-visible:ring-1",
              "focus-visible:ring-[var(--color-brand-400)] focus-visible:rounded-sm"
            )}
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* Right: certifications + Made in India */}
      <div className="flex items-center gap-4">
        {CERTIFICATIONS.map(({ icon: Icon, label }) => (
          <span
            key={label}
            title={label}
            aria-label={label}
            className="flex items-center gap-1.5 text-[10px] font-medium text-[var(--color-surface-600)] uppercase tracking-wide"
          >
            <Icon className="w-3.5 h-3.5 text-[var(--color-brand-500)]" aria-hidden="true" />
            {label}
          </span>
        ))}

        <span className="flex items-center gap-1.5 text-[10px] font-medium text-[var(--color-surface-600)] uppercase tracking-wide">
          Made in
          {/* India flag emoji is purely decorative */}
          <span aria-hidden="true">🇮🇳</span>
          India
        </span>
      </div>
    </div>
  );
}
