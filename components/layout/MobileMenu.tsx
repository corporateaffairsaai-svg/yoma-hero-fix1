"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import type { NavItem } from "@/types";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
  isActive: (href: string) => boolean;
}

// Framer Motion v12 — cubic-bezier arrays must be 4-tuples
const easeExpo: [number, number, number, number] = [0.19, 1, 0.22, 1];
const easeIn:   [number, number, number, number] = [0.4, 0, 1, 1];

const drawerVariants: Variants = {
  hidden: { opacity: 0, y: -16, transition: { duration: 0.2, ease: easeIn } },
  visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease: easeExpo } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.2, ease: easeIn } },
};

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.055, delayChildren: 0.06 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: easeExpo } },
};

const accordionVariants: Variants = {
  collapsed: { height: 0, opacity: 0, transition: { duration: 0.22, ease: easeIn } },
  expanded:  { height: "auto", opacity: 1, transition: { duration: 0.28, ease: easeExpo } },
};

/**
 * Full-screen mobile navigation drawer.
 * Slides down from the Navbar, stacking over page content.
 * Accordion sub-menus for items with children.
 * Closes on route change (via useNavbar hook in parent).
 */
export default function MobileMenu({
  isOpen,
  onClose,
  navItems,
  isActive,
}: MobileMenuProps) {
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const toggleAccordion = (label: string) =>
    setOpenAccordion((prev) => (prev === label ? null : label));

  return (
    <AnimatePresence>
      {isOpen && (
        <div key="mobile-menu-wrapper" className="contents">
          {/* Backdrop */}
          <motion.div
            key="mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[60px] z-[190] bg-black/40 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.div
            key="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={drawerVariants}
            className={cn(
              "fixed inset-x-0 top-[60px] z-[195]",
              "max-h-[calc(100dvh-60px)] overflow-y-auto",
              "bg-[var(--color-background)]",
              "border-b border-[var(--color-border)]",
              "shadow-[var(--shadow-2xl)]"
            )}
          >
            <nav aria-label="Mobile navigation" className="px-4 pt-4 pb-8">
              <motion.ul
                variants={listVariants}
                initial="hidden"
                animate="visible"
                className="space-y-1"
                role="list"
              >
                {navItems.map((item) => {
                  const hasChildren = item.children && item.children.length > 0;
                  const isAccordionOpen = openAccordion === item.label;
                  const active = isActive(item.href);

                  return (
                    <motion.li key={item.href} variants={itemVariants}>
                      {hasChildren ? (
                        <div>
                          {/* Accordion trigger */}
                          <button
                            type="button"
                            onClick={() => toggleAccordion(item.label)}
                            aria-expanded={isAccordionOpen}
                            className={cn(
                              "w-full flex items-center justify-between",
                              "px-4 py-3.5 rounded-[var(--radius-xl)]",
                              "text-base font-semibold",
                              "transition-colors duration-[var(--duration-fast)]",
                              "focus-visible:outline-none focus-visible:ring-2",
                              "focus-visible:ring-[var(--color-brand-500)]",
                              isAccordionOpen || active
                                ? "text-[var(--color-brand-500)] bg-[var(--color-brand-50)] dark:bg-[var(--color-brand-950)]"
                                : "text-[var(--color-foreground)] hover:bg-[var(--color-background-subtle)]"
                            )}
                          >
                            {item.label}
                            <ChevronDown
                              className={cn(
                                "w-4 h-4 transition-transform duration-200",
                                isAccordionOpen ? "rotate-180" : "rotate-0"
                              )}
                              aria-hidden="true"
                            />
                          </button>

                          {/* Accordion body */}
                          <AnimatePresence initial={false}>
                            {isAccordionOpen && (
                              <motion.ul
                                key="accordion-body"
                                initial="collapsed"
                                animate="expanded"
                                exit="collapsed"
                                variants={accordionVariants}
                                className="overflow-hidden pl-4 mt-1 space-y-0.5"
                                role="list"
                              >
                                <li>
                                  <Link
                                    href={item.href}
                                    onClick={onClose}
                                    className={cn(
                                      "flex items-center gap-2 px-4 py-2.5",
                                      "rounded-[var(--radius-lg)]",
                                      "text-xs font-semibold uppercase tracking-wider",
                                      "text-[var(--color-foreground-subtle)]",
                                      "hover:text-[var(--color-brand-500)]",
                                      "hover:bg-[var(--color-background-subtle)]",
                                      "transition-colors duration-[var(--duration-fast)]"
                                    )}
                                  >
                                    All {item.label}
                                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                  </Link>
                                </li>

                                {item.children!.map((child) => (
                                  <li key={child.href}>
                                    <Link
                                      href={child.href}
                                      onClick={onClose}
                                      className={cn(
                                        "flex flex-col px-4 py-3",
                                        "rounded-[var(--radius-lg)]",
                                        "transition-colors duration-[var(--duration-fast)]",
                                        "focus-visible:outline-none focus-visible:ring-2",
                                        "focus-visible:ring-[var(--color-brand-500)]",
                                        isActive(child.href)
                                          ? "bg-[var(--color-brand-50)] dark:bg-[var(--color-brand-950)]"
                                          : "hover:bg-[var(--color-background-subtle)]"
                                      )}
                                    >
                                      <span
                                        className={cn(
                                          "text-sm font-medium",
                                          isActive(child.href)
                                            ? "text-[var(--color-brand-600)] dark:text-[var(--color-brand-300)]"
                                            : "text-[var(--color-foreground)]"
                                        )}
                                      >
                                        {child.label}
                                      </span>
                                      {child.description && (
                                        <span className="mt-0.5 text-xs text-[var(--color-foreground-subtle)] leading-snug">
                                          {child.description}
                                        </span>
                                      )}
                                    </Link>
                                  </li>
                                ))}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        /* Plain link */
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className={cn(
                            "flex items-center px-4 py-3.5",
                            "rounded-[var(--radius-xl)]",
                            "text-base font-semibold",
                            "transition-colors duration-[var(--duration-fast)]",
                            "focus-visible:outline-none focus-visible:ring-2",
                            "focus-visible:ring-[var(--color-brand-500)]",
                            active
                              ? "text-[var(--color-brand-500)] bg-[var(--color-brand-50)] dark:bg-[var(--color-brand-950)]"
                              : "text-[var(--color-foreground)] hover:bg-[var(--color-background-subtle)]"
                          )}
                          aria-current={active ? "page" : undefined}
                        >
                          {item.label}
                        </Link>
                      )}
                    </motion.li>
                  );
                })}
              </motion.ul>

              {/* CTA block */}
              <motion.div
                variants={itemVariants}
                className="mt-6 pt-6 border-t border-[var(--color-border)] flex flex-col gap-3"
              >
                <Button asChild variant="outline" size="lg" className="w-full">
                  <Link href="/contact" onClick={onClose}>Contact Sales</Link>
                </Button>
                <Button asChild variant="primary" size="lg" className="w-full">
                  <Link href="/demo" onClick={onClose}>Book a Demo</Link>
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
