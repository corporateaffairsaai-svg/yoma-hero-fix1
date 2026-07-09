import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ─── CVA variant definitions ──────────────────────────────────────────────────

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2",
    "font-[var(--font-sans)] font-semibold",
    "whitespace-nowrap select-none",
    "rounded-[var(--radius-lg)]",
    "transition-all duration-[var(--duration-base)]",
    "focus-visible:outline-none focus-visible:ring-2",
    "focus-visible:ring-[var(--color-brand-500)] focus-visible:ring-offset-2",
    "focus-visible:ring-offset-[var(--color-background)]",
    "disabled:pointer-events-none disabled:opacity-50",
    "cursor-pointer",
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-[var(--color-brand-500)] text-white",
          "hover:bg-[var(--color-brand-600)]",
          "active:bg-[var(--color-brand-700)]",
          "shadow-[var(--shadow-sm)]",
          "hover:shadow-[var(--shadow-glow-brand)]",
        ],
        secondary: [
          "bg-[var(--color-background-muted)] text-[var(--color-foreground)]",
          "border border-[var(--color-border)]",
          "hover:bg-[var(--color-background-subtle)]",
          "hover:border-[var(--color-border-strong)]",
          "active:bg-[var(--color-background-muted)]",
        ],
        outline: [
          "bg-transparent text-[var(--color-brand-500)]",
          "border border-[var(--color-brand-500)]",
          "hover:bg-[var(--color-brand-50)]",
          "dark:hover:bg-[var(--color-brand-950)]",
          "active:bg-[var(--color-brand-100)]",
        ],
        ghost: [
          "bg-transparent text-[var(--color-foreground-muted)]",
          "hover:bg-[var(--color-background-muted)]",
          "hover:text-[var(--color-foreground)]",
          "active:bg-[var(--color-background-subtle)]",
        ],
        link: [
          "bg-transparent text-[var(--color-brand-500)]",
          "underline-offset-4 hover:underline",
          "p-0 h-auto rounded-none",
        ],
        destructive: [
          "bg-[var(--color-danger-500)] text-white",
          "hover:bg-[var(--color-danger-600)]",
        ],
      },
      size: {
        xs:   "h-7  px-3    text-xs  gap-1.5",
        sm:   "h-8  px-3.5  text-sm  gap-1.5",
        md:   "h-10 px-5    text-sm  gap-2",
        lg:   "h-12 px-7    text-base gap-2",
        xl:   "h-14 px-9    text-lg  gap-2.5",
        icon: "h-10 w-10   p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

// ─── Component ────────────────────────────────────────────────────────────────

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /**
   * Render as the child element (e.g. a Next.js Link).
   * When true, do NOT use leftIcon/rightIcon — place icons inside
   * the child element directly to avoid passing props to a Fragment.
   */
  asChild?: boolean;
  /**
   * Left icon. Only used when asChild=false.
   */
  leftIcon?: React.ReactNode;
  /**
   * Right icon. Only used when asChild=false.
   */
  rightIcon?: React.ReactNode;
  /** Shows a spinner and disables the button */
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      leftIcon,
      rightIcon,
      loading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    // When asChild=true, Slot clones the single child element and merges props.
    // Wrapping in a Fragment would cause "Invalid prop className on Fragment".
    // So when asChild=true we render children directly (icons must be inside child).
    const content = asChild ? (
      children
    ) : loading ? (
      <>
        <Spinner />
        {children}
      </>
    ) : (
      <>
        {leftIcon && (
          <span aria-hidden="true" className="shrink-0">
            {leftIcon}
          </span>
        )}
        {children}
        {rightIcon && (
          <span aria-hidden="true" className="shrink-0">
            {rightIcon}
          </span>
        )}
      </>
    );

    return (
      <Comp
        className={cn(buttonVariants({ variant, size }), className)}
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading}
        {...props}
      >
        {content}
      </Comp>
    );
  }
);
Button.displayName = "Button";

// ─── Internal Spinner ─────────────────────────────────────────────────────────

function Spinner() {
  return (
    <svg
      className="animate-spin h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  );
}

export { Button, buttonVariants };
