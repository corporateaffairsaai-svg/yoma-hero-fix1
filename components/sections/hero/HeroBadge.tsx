import { cn } from "@/lib/utils";

interface HeroBadgeProps {
  className?: string;
}

/**
 * HeroBadge — corporate eyebrow label.
 * YOMA blue border + background tint. Orange dot indicator.
 * No Sparkles icon, no neon glow. Clean enterprise style.
 */
export default function HeroBadge({ className }: HeroBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2",
        "px-3.5 py-1.5",
        "rounded-[var(--radius-pill)]",
        "border border-[rgba(46,124,246,0.45)]",
        "bg-[rgba(46,124,246,0.08)]",
        className
      )}
    >
      {/* Orange indicator dot — YOMA accent */}
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0 motion-safe:animate-pulse"
        style={{ background: "#F7941D" }}
        aria-hidden="true"
      />
      <span
        className="text-xs font-semibold tracking-[0.1em] uppercase"
        style={{ color: "#84b8f8", fontFamily: "var(--font-sans)" }}
      >
        AI-Powered Workforce Platform
      </span>
    </div>
  );
}
