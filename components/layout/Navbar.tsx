"use client";

import {
  useState, useEffect, useRef, useCallback,
} from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ArrowRight, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import NavLogo from "./NavLogo";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";

// ─── Constants ─────────────────────────────────────────────────────────────────
const NAV_HEIGHT       = 84;   // px — the sticky bar height
const PANEL_OFFSET     = 16;   // px — gap between bottom of navbar and top of panel
const CLOSE_DELAY_MS   = 140;  // ms — grace period before closing on mouse-leave
const ANIM_DURATION    = 0.22; // s  — panel appear/disappear

// Framer ease that matches the rest of the site
const EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];

// ─── Nav data ──────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  {
    label: "Solutions",
    children: [
      { label: "AI Workforce Platform",   href: "/solutions/ai-platform",     desc: "Machine-learning powered hiring and matching",  icon: "⚡" },
      { label: "Permanent Hiring",        href: "/solutions/permanent-hiring", desc: "Executive search and volume hiring",            icon: "👥" },
      { label: "Managed Staffing",        href: "/solutions/managed-staffing", desc: "End-to-end contractual workforce management",   icon: "🏭" },
      { label: "Payroll Management",      href: "/solutions/payroll",          desc: "Automated, 98.2% accurate payroll processing",  icon: "💰" },
      { label: "Compliance & Statutory",  href: "/solutions/compliance",       desc: "PF, ESI, PT, LWF — zero penalty guarantee",    icon: "🛡️" },
      { label: "Background Verification", href: "/solutions/bgv",              desc: "AI-accelerated BGV in 24–72 hours",             icon: "✅" },
    ],
  },
  {
    label: "Services",
    children: [
      { label: "RPO",                href: "/services/rpo",              desc: "Recruitment process outsourcing",          icon: "🎯" },
      { label: "Executive Search",   href: "/services/executive-search", desc: "C-suite and leadership hiring",            icon: "🏆" },
      { label: "Industrial Staffing",href: "/services/industrial",       desc: "Blue-collar and factory workforce",        icon: "⚙️" },
      { label: "BPO Staffing",       href: "/services/bpo",              desc: "Customer support and back-office teams",  icon: "📞" },
      { label: "Apprenticeship",     href: "/services/apprenticeship",   desc: "NAPS and NATS apprenticeship programmes", icon: "🎓" },
      { label: "Gig Workforce",      href: "/services/gig",              desc: "Flexible workforce on-demand",            icon: "🔄" },
    ],
  },
  { label: "Industries", href: "/industries" },
  { label: "About",      href: "/about"      },
  { label: "Platform",   href: "/platform"   },
];

type ChildItem = { label: string; href: string; desc: string; icon: string };

// ─── Portal-based mega-menu panel ─────────────────────────────────────────────
/**
 * MegaMenuPanel
 *
 * Rendered via createPortal into document.body so it is NEVER inside the
 * <header> stacking context. This prevents it from overlapping the Hero
 * section headline through a z-index conflict.
 *
 * Positioned with `position: fixed` exactly below the navbar row:
 *   top = NAV_HEIGHT + PANEL_OFFSET
 *
 * Width: 960px (capped at viewport), centred with `left: 50%; translateX(-50%)`.
 */
function MegaMenuPanel({
  items,
  onClose,
  onMouseEnter,
  onMouseLeave,
  mounted,
}: {
  items: ChildItem[];
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  mounted: boolean;
}) {
  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {mounted && (
        <>
          {/* ── Invisible backdrop — click outside closes ── */}
          <div
            className="fixed inset-0"
            style={{ zIndex: 299 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* ── Panel ── */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: ANIM_DURATION, ease: EASE }}
            role="menu"
            aria-label="Navigation sub-menu"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave ?? onClose}
            style={{
              // Fixed positioning — always sits below the navbar
              position:   "fixed",
              top:        NAV_HEIGHT + PANEL_OFFSET,
              left:       "50%",
              transform:  "translateX(-50%)",
              width:      "min(960px, calc(100vw - 32px))",
              zIndex:     300,
              // Glass card
              background:         "rgba(7, 20, 38, 0.97)",
              border:             "1px solid rgba(46, 124, 246, 0.20)",
              borderRadius:       "20px",
              padding:            "20px",
              backdropFilter:     "blur(28px)",
              WebkitBackdropFilter: "blur(28px)",
              boxShadow:          [
                "0 32px 72px rgba(0, 0, 0, 0.60)",
                "0 8px 24px rgba(0, 0, 0, 0.40)",
                "0 0 0 1px rgba(46, 124, 246, 0.06)",
              ].join(", "),
            }}
          >
            {/* Items grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  role="menuitem"
                  className="group flex items-start gap-3.5 px-4 py-3.5 rounded-[14px] hover:bg-[rgba(46,124,246,0.10)] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7CF6]"
                >
                  {/* Icon badge */}
                  <span
                    className="flex items-center justify-center w-9 h-9 rounded-[10px] text-[17px] shrink-0 mt-0.5"
                    style={{ background: "rgba(46,124,246,0.10)" }}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>

                  <div className="min-w-0 flex flex-col justify-center">
                    <p className="text-[13px] font-semibold text-white/88 group-hover:text-white transition-colors leading-snug">
                      {item.label}
                    </p>
                    <p className="text-[11px] text-white/38 mt-0.5 leading-tight group-hover:text-white/55 transition-colors">
                      {item.desc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Footer row */}
            <div
              className="mt-3 pt-3 flex items-center justify-between px-2"
              style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
            >
              <span className="text-[11px] text-white/28">
                Need help choosing the right service?
              </span>
              <Link
                href="/contact"
                onClick={onClose}
                className="flex items-center gap-1.5 text-[12px] font-semibold text-[#2E7CF6] hover:text-[#6ab5ff] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2E7CF6] rounded"
              >
                Talk to an expert
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}

// ─── Main Navbar ───────────────────────────────────────────────────────────────
export default function Navbar() {
  const [scrolled,        setScrolled]       = useState(false);
  const [mobileOpen,      setMobileOpen]     = useState(false);
  const [openDropdown,    setOpenDropdown]   = useState<string | null>(null);
  const [mobileExpanded,  setMobileExpanded] = useState<string | null>(null);
  // Portals require the DOM — use a stable ref check instead of setState-in-effect
  const [portalMounted,   setPortalMounted]  = useState(false);

  // hydration guard — portals need the DOM.
  // We use a layout effect equivalent: schedule state update via requestAnimationFrame
  // so it never fires synchronously inside the effect body.
  useEffect(() => {
    const id = requestAnimationFrame(() => setPortalMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Close timer — prevents flicker on fast mouse transitions between items
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleClose = useCallback(() => {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), CLOSE_DELAY_MS);
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  const openItem = useCallback(
    (label: string) => { cancelClose(); setOpenDropdown(label); },
    [cancelClose]
  );

  // Scroll listener
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape key
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpenDropdown(null); setMobileOpen(false); }
    };
    document.addEventListener("keydown", fn);
    return () => document.removeEventListener("keydown", fn);
  }, []);

  // Close dropdown on scroll (Stripe/Deel behaviour)
  useEffect(() => {
    const onScroll = () => { if (openDropdown) setOpenDropdown(null); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [openDropdown]);

  const closeAll = useCallback(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileExpanded(null);
  }, []);

  // The currently-open item's children (for the portal panel)
  const activeItem = NAV_ITEMS.find((n) => n.label === openDropdown && n.children);

  return (
    <div className="contents">
      <ScrollProgressBar />

      {/* ── Fixed header bar ───────────────────────────────── */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 transition-all duration-300",
          scrolled
            ? "border-b border-white/8 shadow-[0_2px_20px_rgba(0,0,0,0.40)]"
            : "border-b border-transparent"
        )}
        style={{
          zIndex:               200, // sits below the portal panel (z:300)
          height:               `${NAV_HEIGHT}px`,
          background:           scrolled ? "rgba(7,20,38,0.94)" : "rgba(7,20,38,0.0)",
          backdropFilter:       scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        }}
        role="banner"
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex items-center justify-between gap-6 h-full">

            {/* Logo */}
            <NavLogo light />

            {/* ── Desktop nav ──────────────────────────────── */}
            <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
              {NAV_ITEMS.map((item) =>
                item.children ? (
                  // Trigger — hover and click both work
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => openItem(item.label)}
                    onMouseLeave={scheduleClose}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown(openDropdown === item.label ? null : item.label)
                      }
                      onFocus={() => openItem(item.label)}
                      aria-expanded={openDropdown === item.label}
                      aria-haspopup="menu"
                      className={cn(
                        "flex items-center gap-1.5 h-10 px-4 rounded-xl text-[14px] font-medium",
                        "transition-all duration-150",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7CF6]",
                        openDropdown === item.label
                          ? "text-white bg-[rgba(46,124,246,0.12)]"
                          : "text-white/60 hover:text-white hover:bg-white/5"
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "w-3.5 h-3.5 transition-transform duration-200",
                          openDropdown === item.label ? "rotate-180 text-[#2E7CF6]" : ""
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href!}
                    onClick={closeAll}
                    className="flex items-center h-10 px-4 rounded-xl text-[14px] font-medium text-white/60 hover:text-white hover:bg-white/5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7CF6]"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            {/* ── Right actions ─────────────────────────────── */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Search"
                className="hidden md:flex items-center justify-center w-9 h-9 rounded-xl text-white/45 hover:text-white hover:bg-white/8 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7CF6]"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
              </button>

              <Link
                href="/platform"
                className="hidden lg:flex items-center h-9 px-4 rounded-xl text-[13px] font-semibold text-white/60 hover:text-white border border-white/12 hover:border-white/22 hover:bg-white/5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7CF6]"
              >
                Platform
              </Link>

              <Link
                href="/contact"
                className="hidden sm:flex items-center gap-2 h-9 px-5 rounded-xl text-[13px] font-bold text-white transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_20px_rgba(46,124,246,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7CF6]"
                style={{ background: "linear-gradient(135deg, #2E7CF6 0%, #2066d4 100%)" }}
              >
                Get in Touch
              </Link>

              {/* Mobile hamburger */}
              <button
                type="button"
                className="flex lg:hidden items-center justify-center w-9 h-9 rounded-xl text-white/65 hover:text-white hover:bg-white/8 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7CF6]"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              >
                <AnimatePresence mode="wait">
                  {mobileOpen ? (
                    <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <X className="w-5 h-5" aria-hidden="true" />
                    </motion.span>
                  ) : (
                    <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <Menu className="w-5 h-5" aria-hidden="true" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Portal mega-menu — rendered in document.body ──── */}
      {/* Mouse-enter/leave handlers are applied directly on the panel's motion.div
          via the onMouseEnter / onMouseLeave props passed through. */}
      {portalMounted && activeItem?.children && (
        <MegaMenuPanel
          items={activeItem.children}
          onClose={closeAll}
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
          mounted={openDropdown === activeItem.label}
        />
      )}

      {/* ── Mobile slide-down drawer ───────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.20, ease: EASE }}
            className="fixed left-0 right-0 overflow-hidden lg:hidden"
            style={{
              top:                `${NAV_HEIGHT}px`,
              zIndex:             300,
              background:         "rgba(7,20,38,0.98)",
              backdropFilter:     "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              borderBottom:       "1px solid rgba(255,255,255,0.07)",
              boxShadow:          "0 16px 40px rgba(0,0,0,0.50)",
            }}
          >
            <nav
              className="px-4 py-4 space-y-0.5 max-h-[75vh] overflow-y-auto"
              aria-label="Mobile navigation"
            >
              {NAV_ITEMS.map((item) => (
                <div key={item.label}>
                  {item.href && !item.children ? (
                    <Link
                      href={item.href}
                      onClick={closeAll}
                      className="flex items-center h-11 px-4 rounded-xl text-[15px] font-medium text-white/70 hover:text-white hover:bg-white/6 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpanded(mobileExpanded === item.label ? null : item.label)
                        }
                        aria-expanded={mobileExpanded === item.label}
                        className="flex items-center justify-between w-full h-11 px-4 rounded-xl text-[15px] font-medium text-white/70 hover:text-white hover:bg-white/6 transition-colors"
                      >
                        {item.label}
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 transition-transform duration-200",
                            mobileExpanded === item.label ? "rotate-180 text-[#2E7CF6]" : ""
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence>
                        {mobileExpanded === item.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden pl-3 mt-0.5 space-y-0.5"
                          >
                            {item.children!.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={closeAll}
                                className="flex items-center gap-3 h-10 px-4 rounded-xl text-[14px] text-white/55 hover:text-white hover:bg-white/5 transition-colors"
                              >
                                <span className="text-[15px]" aria-hidden="true">{child.icon}</span>
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  )}
                </div>
              ))}

              {/* Mobile CTA */}
              <div className="pt-3 pb-1 border-t border-white/8 mt-2">
                <Link
                  href="/contact"
                  onClick={closeAll}
                  className="flex items-center justify-center h-12 rounded-xl text-[14px] font-bold text-white"
                  style={{ background: "linear-gradient(135deg, #2E7CF6 0%, #2066d4 100%)" }}
                >
                  Get in Touch
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer that pushes page content below the fixed 84px bar */}
      <div aria-hidden="true" style={{ height: `${NAV_HEIGHT}px` }} />
    </div>
  );
}
