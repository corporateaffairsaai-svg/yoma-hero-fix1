import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeUp } from "@/components/animations";
import { Button } from "@/components/ui/Button";
import Section from "@/components/layout/Section";
import Container from "@/components/layout/Container";
import FeaturesHeader from "./FeaturesHeader";
import FeaturesGrid from "./FeaturesGrid";

/**
 * FeaturesSection
 *
 * Second homepage section, directly below the Hero.
 * Dark surface-950 background continues the hero's visual tone.
 *
 * Structure:
 *   FeaturesHeader  — eyebrow / heading / subtitle
 *   FeaturesGrid    — 3×2 feature cards
 *   Bottom CTA      — "Explore all solutions" link
 */
export default function FeaturesSection() {
  return (
    <Section
      id="features"
      spacing="lg"
      className="bg-[var(--color-surface-950)] relative overflow-hidden"
    >
      {/* Subtle mid-section radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(46,124,246,0.07)_0%,transparent_65%)]" />
      </div>

      <Container className="relative z-10">
        {/* Header */}
        <FeaturesHeader />

        {/* Card grid */}
        <div className="mt-14 lg:mt-16">
          <FeaturesGrid />
        </div>

        {/* Bottom CTA */}
        <FadeUp delay={0.35}>
          <div className="mt-12 flex justify-center">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-[rgba(46,124,246,0.4)] text-[var(--color-brand-300)] hover:bg-[rgba(46,124,246,0.1)] hover:border-[var(--color-brand-400)]"
            >
              <Link href="/solutions" className="flex items-center gap-2">
                Explore all solutions
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </FadeUp>
      </Container>
    </Section>
  );
}
