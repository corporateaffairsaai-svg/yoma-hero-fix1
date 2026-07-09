import Navbar from "@/components/layout/Navbar";
import BackToTop from "@/components/ui/BackToTop";
import { FooterSection } from "@/components/sections/footer";

/**
 * Marketing layout — wraps all public-facing pages.
 * Background: #071426 (YOMA deep navy, spec color)
 * Navbar is fixed at 84px height.
 */
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#071426" }}>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <FooterSection />
      <BackToTop />
    </div>
  );
}
