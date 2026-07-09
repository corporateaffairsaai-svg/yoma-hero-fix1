"use client";

import Link from "next/link";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

interface NavDropdownProps {
  item: NavItem;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  isActive: (href: string) => boolean;
}

// Framer Motion v12 requires cubic-bezier arrays typed as 4-tuples
const easeOut: [number, number, number, number] = [0, 0, 0.2, 1];
const easeIn:  [number, number, number, number] = [0.4, 0, 1, 1];

const dropdownVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -8,
    scale: 0.98,
    transition: { duration: 0.15, ease: easeIn },
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.2, ease: easeOut },
  },
};

/**
 * Desktop dropdown panel — attaches to a nav item that has `children`.
 * Opens on hover (pointer) and focus (keyboard), closes on mouse-leave or blur.
 * Fully keyboard navigable: Tab through children, Escape closes.
 */
export default function NavDropdown({
  item,
  isOpen,
  onOpen,
  onClose,
  isActive,
}: NavDropdownProps) {
  const hasChildren = item.children && item.children.length > 0;

  if (!hasChildren) return null;

  return (
    <div
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
      onFocus={onOpen}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          onClose();
        }
      }}
    >
      {/* Trigger button */}
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={() => (isOpen ? onClose() : onOpen())}
        className={cn(
          "group/trigger flex items-center gap-1 px-1 py-1.5",
          "text-sm font-medium",
          "rounded-[var(--radius-md)]",
          "transition-colors duration-[var(--duration-fast)]",
          "focus-visible:outline-none focus-visible:ring-2",
          "focus-visible:ring-[var(--color-brand-500)]",
          isActive(item.href)
            ? "text-[var(--color-brand-500)]"
            : "text-[var(--color-foreground-muted)] hover:text-[var(--color-foreground)]"
        )}
      >
        {item.label}
        <svg
          viewBox="0 0 12 12"
          fill="none"
          className={cn(
            "w-3 h-3 mt-px shrink-0",
            "transition-transform duration-200",
            isOpen ? "rotate-180" : "rotate-0"
          )}
          aria-hidden="true"
        >
          <path
            d="M2 4L6 8L10 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Dropdown panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="dropdown"
            role="menu"
            aria-label={`${item.label} submenu`}
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={dropdownVariants}
            className={cn(
              "absolute top-full left-1/2 -translate-x-1/2 mt-2",
              "w-[320px]",
              "bg-[var(--color-background)]",
              "border border-[var(--color-border)]",
              "rounded-[var(--radius-2xl)]",
              "shadow-[var(--shadow-xl)]",
              "overflow-hidden",
              "z-[var(--z-dropdown)]",
              "before:content-[''] before:absolute before:-top-[5px] before:left-1/2 before:-translate-x-1/2",
              "before:w-2.5 before:h-2.5 before:rotate-45",
              "before:bg-[var(--color-background)] before:border-l before:border-t",
              "before:border-[var(--color-border)]"
            )}
          >
            {/* Header link to section root */}
            <div className="px-4 pt-4 pb-3 border-b border-[var(--color-border)]">
              <Link
                href={item.href}
                role="menuitem"
                className={cn(
                  "flex items-center justify-between w-full",
                  "text-xs font-semibold uppercase tracking-[0.1em]",
                  "text-[var(--color-foreground-subtle)]",
                  "hover:text-[var(--color-brand-500)]",
                  "transition-colors duration-[var(--duration-fast)]",
                  "focus-visible:outline-none focus-visible:text-[var(--color-brand-500)]"
                )}
                onClick={onClose}
              >
                All {item.label}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Child links */}
            <ul className="p-2" role="none">
              {item.children!.map((child, i) => (
                <motion.li
                  key={child.href}
                  custom={i}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.18, delay: i * 0.04, ease: easeOut },
                  }}
                  role="none"
                >
                  <Link
                    href={child.href}
                    role="menuitem"
                    onClick={onClose}
                    className={cn(
                      "group/item flex items-start gap-3 w-full",
                      "px-3 py-3",
                      "rounded-[var(--radius-xl)]",
                      "transition-all duration-[var(--duration-fast)]",
                      "focus-visible:outline-none focus-visible:ring-2",
                      "focus-visible:ring-[var(--color-brand-500)]",
                      isActive(child.href)
                        ? "bg-[var(--color-brand-50)] dark:bg-[var(--color-brand-950)]"
                        : "hover:bg-[var(--color-background-subtle)]"
                    )}
                  >
                    <span
                      className={cn(
                        "mt-1.5 w-1.5 h-1.5 rounded-full shrink-0",
                        "transition-colors duration-[var(--duration-fast)]",
                        isActive(child.href)
                          ? "bg-[var(--color-brand-500)]"
                          : "bg-[var(--color-border-strong)] group-hover/item:bg-[var(--color-brand-400)]"
                      )}
                      aria-hidden="true"
                    />
                    <div>
                      <p
                        className={cn(
                          "text-sm font-semibold leading-snug",
                          "transition-colors duration-[var(--duration-fast)]",
                          isActive(child.href)
                            ? "text-[var(--color-brand-600)] dark:text-[var(--color-brand-300)]"
                            : "text-[var(--color-foreground)] group-hover/item:text-[var(--color-brand-500)]"
                        )}
                      >
                        {child.label}
                      </p>
                      {child.description && (
                        <p className="mt-0.5 text-xs text-[var(--color-foreground-subtle)] leading-snug">
                          {child.description}
                        </p>
                      )}
                    </div>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
