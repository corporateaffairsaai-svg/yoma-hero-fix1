"use client";

import { useEffect, useState, useCallback } from "react";
import { usePathname } from "next/navigation";

export interface UseNavbarReturn {
  /** True when page has scrolled past the threshold */
  isScrolled: boolean;
  /** True when navbar background should be solid (scrolled or menu open) */
  isSolid: boolean;
  /** Mobile menu open state */
  isMobileOpen: boolean;
  /** Toggle mobile menu */
  toggleMobile: () => void;
  /** Close mobile menu */
  closeMobile: () => void;
  /** Currently active pathname */
  pathname: string;
  /** Returns true if the given href matches the current route */
  isActive: (href: string) => boolean;
}

const SCROLL_THRESHOLD = 20;

export function useNavbar(): UseNavbarReturn {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // ── Scroll detection ────────────────────────────────────────────────────────
  useEffect(() => {
    const sync = () => setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, []);

  // ── Close mobile menu on route change ───────────────────────────────────────
  useEffect(() => {
    const close = () => setIsMobileOpen(false);
    close();
  }, [pathname]);

  // ── Lock body scroll when mobile menu is open ───────────────────────────────
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  const toggleMobile = useCallback(
    () => setIsMobileOpen((prev) => !prev),
    []
  );

  const closeMobile = useCallback(() => setIsMobileOpen(false), []);

  const isActive = useCallback(
    (href: string) => {
      if (href === "/") return pathname === "/";
      return pathname === href || pathname.startsWith(href + "/");
    },
    [pathname]
  );

  return {
    isScrolled,
    isSolid: isScrolled || isMobileOpen,
    isMobileOpen,
    toggleMobile,
    closeMobile,
    pathname,
    isActive,
  };
}
