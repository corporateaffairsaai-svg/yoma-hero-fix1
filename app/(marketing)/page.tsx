import { HeroSection } from "@/components/sections/hero";
import AboutSection from "@/components/sections/about/AboutSection";
import { TrustSection } from "@/components/sections/trust";
import ServicesSection from "@/components/sections/services/ServicesSection";
import IndustriesSection from "@/components/sections/industries/IndustriesSection";
import CTASection from "@/components/sections/cta/CTASection";
import TestimonialsSection from "@/components/sections/testimonials/TestimonialsSection";
import WhyYomaSection from "@/components/sections/why-yoma/WhyYomaSection";
import DemoVideoSection from "@/components/sections/video/DemoVideoSection";
import VoiceAgentWidget from "@/components/platform/assistant/VoiceAgentWidget";

/**
 * YOMA Homepage — section order from YOMA_Homepage_Content_v4.docx
 *
 * 1. Hero          — 100dvh, locked H1, locked subtitle, locked CTAs, 3 float cards
 * 2. About         — locked H2, 3 locked paragraphs, Read More CTA, parallax image
 * 3. Trust Stats   — locked stats: 40,000+ | 6,000+ | 160+ | 330+ | 8,000+
 * 4. Services      — 8 locked service cards with photography
 * 5. Industries    — 8 locked industry cards with hover blue border
 * 6. CTA Band      — locked "Your Current Staffing Agency Not Delivering?"
 * 7. Testimonials  — 5 verbatim locked testimonials
 * 8. Why YOMA      — alternating blocks (locked copy from services/about)
 * 9. Brand Film    — premium video section (visual only, locked feature list)
 */
export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <TrustSection />
      <ServicesSection />
      <IndustriesSection />
      <CTASection />
      <TestimonialsSection />
      <WhyYomaSection />
      <VoiceAgentWidget />
      <DemoVideoSection />
    </main>
  );
}
