import { Sparkles } from "lucide-react";
import { FadeUp } from "@/components/animations";
import { SectionTitle, Subtitle } from "@/components/ui/Typography";

/**
 * FeaturesHeader
 * Centred eyebrow → headline → subtitle block for the Features section.
 * Reuses SectionTitle and Subtitle from the existing Typography system.
 */
export default function FeaturesHeader() {
  return (
    <div className="text-center space-y-5">
      {/* Eyebrow */}
      <FadeUp delay={0}>
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[rgba(46,124,246,0.35)] bg-[rgba(46,124,246,0.1)]">
          <Sparkles className="w-3.5 h-3.5 text-[var(--color-brand-400)]" aria-hidden="true" />
          <span className="text-xs font-semibold tracking-wide text-[var(--color-brand-300)]">
            What We Offer
          </span>
        </div>
      </FadeUp>

      {/* Heading */}
      <FadeUp delay={0.07}>
        <SectionTitle className="text-white">
          Everything your enterprise{" "}
          <span className="gradient-brand-text">workforce needs</span>
        </SectionTitle>
      </FadeUp>

      {/* Subtitle */}
      <FadeUp delay={0.13}>
        <Subtitle className="text-[rgba(255,255,255,0.45)] max-w-2xl mx-auto">
          From AI-powered talent matching to full-stack payroll compliance —
          YOMA delivers a unified platform built for India&apos;s most
          demanding enterprises.
        </Subtitle>
      </FadeUp>
    </div>
  );
}
