"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface FooterNewsletterProps {
  className?: string;
}

/**
 * FooterNewsletter
 * Compact email capture strip. Sits above the link columns.
 * Controlled input with a success state; no external dependency.
 */
export default function FooterNewsletter({ className }: FooterNewsletterProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
    // Real implementation: POST to newsletter API
  };

  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row sm:items-center justify-between gap-6",
        "py-6 border-b border-[var(--color-surface-800)]",
        className
      )}
    >
      {/* Label */}
      <div className="shrink-0">
        <p className="text-sm font-semibold text-white">Stay in the loop</p>
        <p className="text-xs text-[var(--color-surface-500)] mt-0.5">
          HR insights and platform updates, monthly.
        </p>
      </div>

      {/* Form */}
      {submitted ? (
        <div className="flex items-center gap-2 text-sm text-[var(--color-success-500)]">
          <CheckCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          You&apos;re subscribed — thanks!
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex gap-2 w-full sm:w-auto"
          aria-label="Newsletter subscription"
          noValidate
        >
          <div className="flex-1 sm:w-64">
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <input
              id="footer-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              autoComplete="email"
              required
              aria-describedby={error ? "footer-email-error" : undefined}
              className={cn(
                "w-full h-9 px-3.5",
                "rounded-[var(--radius-lg)]",
                "bg-[var(--color-surface-800)]",
                "border",
                error
                  ? "border-[var(--color-danger-500)]"
                  : "border-[var(--color-surface-700)]",
                "text-sm text-white placeholder:text-[var(--color-surface-600)]",
                "focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-500)]",
                "transition-colors duration-[var(--duration-fast)]"
              )}
            />
            {error && (
              <p
                id="footer-email-error"
                role="alert"
                className="mt-1 text-xs text-[var(--color-danger-500)]"
              >
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            className={cn(
              "inline-flex items-center justify-center gap-1.5 h-9 px-4",
              "rounded-[var(--radius-lg)]",
              "bg-[var(--color-brand-500)] text-white",
              "text-sm font-semibold",
              "hover:bg-[var(--color-brand-600)]",
              "focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-400)] focus:ring-offset-2",
              "focus:ring-offset-[var(--color-surface-950)]",
              "transition-colors duration-[var(--duration-fast)]",
              "shrink-0"
            )}
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}
