import { FadeIn } from "@/components/animations";
import FooterLogo from "./FooterLogo";
import FooterSocial from "./FooterSocial";
import FooterContact from "./FooterContact";
import FooterNav from "./FooterNav";
import FooterNewsletter from "./FooterNewsletter";
import FooterBottom from "./FooterBottom";

/**
 * FooterSection
 *
 * Full-width site footer for all marketing pages.
 * Composed of:
 *   - Newsletter strip (top)
 *   - Logo + tagline + social + contact (left col)
 *   - 4-column nav grid (right cols)
 *   - Copyright / legal / certifications bar (bottom)
 *
 * Dark background matches the Hero section's `surface-950` tone
 * so the page feels bookended.
 */
export default function FooterSection() {
  return (
    <footer
      aria-label="Site footer"
      className="relative w-full bg-[var(--color-surface-950)] border-t border-[var(--color-surface-800)]"
    >
      {/* Subtle top gradient accent */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-brand-500)]/40 to-transparent"
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">

        {/* Newsletter strip */}
        <FadeIn delay={0}>
          <FooterNewsletter />
        </FadeIn>

        {/* Main footer grid */}
        <FadeIn delay={0.05}>
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12 lg:gap-16">

            {/* Left: identity column */}
            <div className="flex flex-col gap-6">
              <FooterLogo />
              <FooterSocial />
              <FooterContact />
            </div>

            {/* Right: nav columns */}
            <FooterNav />
          </div>
        </FadeIn>

        {/* Bottom bar */}
        <FadeIn delay={0.1}>
          <FooterBottom className="mt-10" />
        </FadeIn>
      </div>
    </footer>
  );
}
