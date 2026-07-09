import { Briefcase } from "lucide-react";
import { FadeUp } from "@/components/animations";
import { SectionTitle, Subtitle } from "@/components/ui/Typography";

/**
 * SolutionsHeader
 * Centred eyebrow → heading → subtitle for the Solutions section.
 * Uses YOMA brand blue as primary eyebrow accent, matching FeaturesHeader.
 */
export default function SolutionsHeader() {
  return (
    <div className="text-center space-y-5">
      {/* Eyebrow — YOMA brand blue */}
      <FadeUp delay={0}>
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[rgba(46,124,246,0.40)] bg-[rgba(46,124,246,0.10)]">
          <Briefcase className="w-3.5 h-3.5 text-[#60a5fa]" aria-hidden="true" />
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#93c5fd]">
            Our Solutions
          </span>
        </div>
      </FadeUp>

      {/* Heading */}
      <FadeUp delay={0.07}>
        <SectionTitle className="text-white">
          One Intelligent Platform.{" "}
          <span
            style={{
              background:
                "linear-gradient(135deg, #60a5fa 0%, #2E7CF6 45%, #F7941D 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Six Enterprise Solutions.
          </span>
        </SectionTitle>
      </FadeUp>

      {/* Subtitle */}
      <FadeUp delay={0.13}>
        <Subtitle className="text-[rgba(255,255,255,0.45)] max-w-2xl mx-auto">
          From AI hiring to payroll, compliance and workforce management — YOMA
          provides a complete digital workforce operating system trusted by
          500+ enterprises across India.
        </Subtitle>
      </FadeUp>
    </div>
  );
}
