import Link from "next/link";
import { cn } from "@/lib/utils";

interface FooterLogoProps {
  className?: string;
}

export default function FooterLogo({ className }: FooterLogoProps) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <Link
        href="/"
        aria-label="YOMA Business Solutions — home"
        className={cn(
          "inline-flex items-center gap-2.5",
          "rounded-[var(--radius-sm)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7CF6]"
        )}
      >
        {/* Icon */}
        <svg width="36" height="36" viewBox="0 0 100 100" fill="none" aria-hidden="true" className="shrink-0">
          <circle cx="50" cy="55" r="38" fill="#9B9B9D" />
          <path d="M18 28 C22 34 30 40 36 46 L40 60 L46 60 L44 44 C38 38 28 30 22 24 Z" fill="#2E7CF6" />
          <path d="M82 28 C78 34 70 40 64 46 L60 60 L54 60 L56 44 C62 38 72 30 78 24 Z" fill="#2E7CF6" />
          <path d="M42 60 L44 80 L50 82 L56 80 L58 60 Z" fill="#2E7CF6" />
          <path d="M44 80 L40 95 L46 96 L50 82 Z" fill="#2E7CF6" />
          <path d="M56 80 L60 95 L54 96 L50 82 Z" fill="#2E7CF6" />
          <path d="M50 8 C46 14 38 20 34 26 C40 24 46 22 50 20 C54 22 60 24 66 26 C62 20 54 14 50 8 Z" fill="#F7941D" />
        </svg>

        <div className="flex flex-col leading-none">
          <span className="text-[17px] font-bold tracking-[-0.01em] text-white" style={{ fontFamily: "var(--font-sans)" }}>
            YOMA
          </span>
          <span className="mt-0.5 text-[8.5px] font-medium tracking-[0.08em] uppercase text-white/45">
            A BYLD Group Company
          </span>
        </div>
      </Link>

      <p className="text-sm text-[rgba(255,255,255,0.45)] leading-relaxed max-w-xs">
        India&apos;s most intelligent workforce platform — AI-powered HR, payroll
        and talent management for 500+ enterprises.
      </p>
    </div>
  );
}
