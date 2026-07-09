import { Mail, Phone, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { CONTACT } from "@/lib/constants/site";

interface FooterContactProps {
  className?: string;
}

/**
 * FooterContact
 * Compact contact info block: email, phone, address.
 * Sits inside the logo column on larger viewports.
 */
export default function FooterContact({ className }: FooterContactProps) {
  return (
    <address
      className={cn(
        "not-italic space-y-2.5",
        className
      )}
    >
      <a
        href={`mailto:${CONTACT.email}`}
        className={cn(
          "flex items-center gap-2.5",
          "text-sm text-[var(--color-surface-400)]",
          "hover:text-white transition-colors duration-[var(--duration-fast)]",
          "focus-visible:outline-none focus-visible:ring-2",
          "focus-visible:ring-[var(--color-brand-400)] focus-visible:rounded-sm"
        )}
      >
        <Mail className="w-4 h-4 shrink-0 text-[var(--color-brand-400)]" aria-hidden="true" />
        {CONTACT.email}
      </a>

      <a
        href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
        className={cn(
          "flex items-center gap-2.5",
          "text-sm text-[var(--color-surface-400)]",
          "hover:text-white transition-colors duration-[var(--duration-fast)]",
          "focus-visible:outline-none focus-visible:ring-2",
          "focus-visible:ring-[var(--color-brand-400)] focus-visible:rounded-sm"
        )}
      >
        <Phone className="w-4 h-4 shrink-0 text-[var(--color-brand-400)]" aria-hidden="true" />
        {CONTACT.phone}
      </a>

      <p className="flex items-start gap-2.5 text-sm text-[var(--color-surface-500)]">
        <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[var(--color-brand-400)]" aria-hidden="true" />
        {CONTACT.address}
      </p>
    </address>
  );
}
