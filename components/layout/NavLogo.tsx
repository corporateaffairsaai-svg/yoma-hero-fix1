import Link from "next/link";
import { cn } from "@/lib/utils";

interface NavLogoProps {
  className?: string;
  /** Light variant for dark backgrounds */
  light?: boolean;
}

/**
 * NavLogo — Official YOMA Business Solutions logo.
 *
 * Faithfully recreates the brand mark from guidelines:
 *   - Gray circle base
 *   - Blue stylised "Y" figure (person with raised arms + legs)
 *   - Orange accent crown/cap at top
 *   - "YOMA" bold blue wordmark
 *   - "A BYLD GROUP COMPANY" gray sub-caption
 */
export default function NavLogo({ className, light = false }: NavLogoProps) {
  const wordmarkColor  = light ? "#ffffff" : "#2E7CF6";
  const taglineColor   = light ? "rgba(255,255,255,0.55)" : "#58585A";

  return (
    <Link
      href="/"
      aria-label="YOMA Business Solutions — home"
      className={cn(
        "group inline-flex items-center gap-2.5 shrink-0",
        "rounded-[var(--radius-sm)]",
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-[#2E7CF6] focus-visible:ring-offset-2",
        className
      )}
    >
      {/* ── SVG Icon Mark ── */}
      <svg
        width="36"
        height="36"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 group-hover:scale-105"
      >
        {/* Gray circle background */}
        <circle cx="50" cy="55" r="38" fill="#9B9B9D" />

        {/* Blue Y-figure: two arms raised outward + body + legs */}
        {/* Left arm */}
        <path d="M18 28 C22 34 30 40 36 46 L40 60 L46 60 L44 44 C38 38 28 30 22 24 Z"
              fill="#2E7CF6" />
        {/* Right arm */}
        <path d="M82 28 C78 34 70 40 64 46 L60 60 L54 60 L56 44 C62 38 72 30 78 24 Z"
              fill="#2E7CF6" />
        {/* Body + legs */}
        <path d="M42 60 L44 80 L50 82 L56 80 L58 60 Z" fill="#2E7CF6" />
        {/* Left leg */}
        <path d="M44 80 L40 95 L46 96 L50 82 Z" fill="#2E7CF6" />
        {/* Right leg */}
        <path d="M56 80 L60 95 L54 96 L50 82 Z" fill="#2E7CF6" />

        {/* Orange crown/cap — the orange accent from the logo */}
        <path d="M50 8 C46 14 38 20 34 26 C40 24 46 22 50 20 C54 22 60 24 66 26 C62 20 54 14 50 8 Z"
              fill="#F7941D" />
      </svg>

      {/* ── Text lockup ── */}
      <div className="flex flex-col leading-none">
        <span
          className="text-[17px] font-bold tracking-[-0.01em] leading-none"
          style={{ color: wordmarkColor, fontFamily: "var(--font-sans)" }}
        >
          YOMA
        </span>
        <span
          className="mt-0.5 text-[8.5px] font-medium tracking-[0.08em] uppercase leading-tight"
          style={{ color: taglineColor, fontFamily: "var(--font-body)" }}
        >
          A BYLD Group Company
        </span>
      </div>
    </Link>
  );
}
