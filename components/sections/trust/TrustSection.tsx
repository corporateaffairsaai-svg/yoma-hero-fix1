import Section from "@/components/layout/Section";
import Container from "@/components/layout/Container";
import { FadeIn } from "@/components/animations";
import TrustHeader from "./TrustHeader";
import StatsGrid from "./StatsGrid";
import TrustedLogos from "./TrustedLogos";

/**
 * TrustSection
 *
 * Third homepage section — sits between Features and Footer.
 * Continues the dark surface-950 visual language from Hero + Features.
 *
 * Structure:
 *   Background — radial glows matching Hero language
 *   TrustHeader  — eyebrow / heading / subtitle
 *   StatsGrid    — 6 animated stat cards
 *   TrustedLogos — dual-row infinite marquee
 */
export default function TrustSection() {
  return (
    <Section
      id="trust"
      spacing="lg"
      className="bg-[var(--color-surface-950)] relative overflow-hidden"
    >
      {/* ── Background — matches Hero ambient glow language ─────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Primary YOMA blue bloom — bottom left */}
        <div className="absolute bottom-0 left-0 w-[700px] h-[500px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(46,124,246,0.12)_0%,transparent_65%)]" />
        {/* Orange accent bloom — top right */}
        <div className="absolute -top-32 right-0 w-[500px] h-[400px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(247,148,29,0.07)_0%,transparent_65%)]" />
        {/* Centre radial grid glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_50%,rgba(46,124,246,0.05)_0%,transparent_70%)]" />
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #2E7CF6 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* ── Top accent line ──────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(46,124,246,0.4)] to-transparent"
      />

      <Container className="relative z-10">
        {/* Header */}
        <TrustHeader />

        {/* Stats grid */}
        <div className="mt-14 lg:mt-16">
          <StatsGrid />
        </div>

        {/* Trusted logos strip */}
        <FadeIn delay={0.2}>
          <div className="mt-16 lg:mt-20">
            <TrustedLogos />
          </div>
        </FadeIn>
      </Container>

      {/* ── Bottom accent line ───────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[rgba(247,148,29,0.3)] to-transparent"
      />
    </Section>
  );
}
