import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Section from "@/components/layout/Section";
import Container from "@/components/layout/Container";
import { FadeUp, FadeIn } from "@/components/animations";
import { Button } from "@/components/ui/Button";
import SolutionsHeader from "./SolutionsHeader";
import SolutionsGrid from "./SolutionsGrid";
import PlatformPreview from "./PlatformPreview";

/**
 * SolutionsSection
 *
 * Fourth homepage section — between TrustSection and Footer.
 * Continues the dark surface-950 visual tone of the entire page.
 *
 * Structure:
 *   Background — radial glows matching Hero / Trust language
 *   SolutionsHeader — eyebrow / heading / subtitle
 *   SolutionsGrid   — 3×2 solution cards
 *   PlatformPreview — animated SaaS dashboard mockup
 *   CTA row         — "Explore all solutions" button
 */
export default function SolutionsSection() {
  return (
    <Section
      id="solutions"
      spacing="xl"
      className="bg-[var(--color-surface-950)] relative overflow-hidden"
    >
      {/* ── Background — same radial bloom language as Hero ──────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* YOMA blue — top right */}
        <div className="absolute -top-40 right-0 w-[700px] h-[600px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(46,124,246,0.14)_0%,transparent_65%)]" />
        {/* Orange — bottom left */}
        <div className="absolute bottom-0 left-0 w-[600px] h-[450px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(247,148,29,0.07)_0%,transparent_65%)]" />
        {/* Soft centre bloom */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_60%,rgba(46,124,246,0.05)_0%,transparent_70%)]" />
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.028]"
          style={{
            backgroundImage: "radial-gradient(circle, #2E7CF6 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* Top accent line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(46,124,246,0.45)] to-transparent"
      />

      <Container className="relative z-10">

        {/* Header */}
        <SolutionsHeader />

        {/* Solution cards */}
        <div className="mt-14 lg:mt-16">
          <SolutionsGrid />
        </div>

        {/* CTA below cards */}
        <FadeUp delay={0.38}>
          <div className="mt-10 flex justify-center">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-[rgba(46,124,246,0.45)] text-[var(--color-brand-300)] hover:bg-[rgba(46,124,246,0.10)] hover:border-[var(--color-brand-400)]"
            >
              <Link href="/solutions" className="flex items-center gap-2">
                Explore all solutions
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </FadeUp>

        {/* Platform Preview — below the cards */}
        <FadeIn delay={0.15}>
          <div className="mt-20 lg:mt-24">
            {/* Section label */}
            <FadeUp delay={0}>
              <div className="text-center mb-10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[rgba(255,255,255,0.28)]">
                  Live Platform Preview
                </p>
                <p className="mt-2 text-2xl md:text-3xl font-bold text-white font-sans">
                  See YOMA in action
                </p>
                <p className="mt-2 text-sm text-[rgba(255,255,255,0.40)] max-w-lg mx-auto">
                  A real-time view of what your team sees every day — hiring
                  funnels, AI matching, payroll and compliance in one unified
                  dashboard.
                </p>
              </div>
            </FadeUp>

            <PlatformPreview />
          </div>
        </FadeIn>

      </Container>

      {/* Bottom accent line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[rgba(247,148,29,0.30)] to-transparent"
      />
    </Section>
  );
}
