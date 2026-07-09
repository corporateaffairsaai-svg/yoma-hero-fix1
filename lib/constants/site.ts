import type { NavItem } from "@/types";

export const SITE_NAME = "YOMA Business Solutions";
export const SITE_TAGLINE = "AI-Powered HR & Business Solutions";
export const SITE_DESCRIPTION =
  "YOMA Business Solutions delivers enterprise-grade HR technology, payroll automation, and workforce management powered by artificial intelligence.";
export const SITE_URL = "https://yomabusiness.com";
export const SITE_OG_IMAGE = "/og-image.jpg";

// ─── Primary navigation ───────────────────────────────────────────────────────

export const PRIMARY_NAV: NavItem[] = [
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      {
        label: "HR Management",
        href: "/solutions/hr-management",
        description: "End-to-end human resource lifecycle management.",
      },
      {
        label: "Payroll Automation",
        href: "/solutions/payroll",
        description: "Accurate, compliant payroll processing at scale.",
      },
      {
        label: "Workforce Analytics",
        href: "/solutions/analytics",
        description: "Real-time insights across your entire workforce.",
      },
      {
        label: "Talent Acquisition",
        href: "/solutions/talent",
        description: "AI-assisted hiring and onboarding workflows.",
      },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Consulting",
        href: "/services/consulting",
        description: "Strategic HR transformation advisory.",
      },
      {
        label: "Implementation",
        href: "/services/implementation",
        description: "Seamless deployment and change management.",
      },
      {
        label: "Managed Services",
        href: "/services/managed",
        description: "Ongoing operational support for your HR function.",
      },
    ],
  },
  { label: "Industries", href: "/industries" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];

// ─── Footer navigation ────────────────────────────────────────────────────────

export const FOOTER_NAV = {
  solutions: [
    { label: "HR Management", href: "/solutions/hr-management" },
    { label: "Payroll Automation", href: "/solutions/payroll" },
    { label: "Workforce Analytics", href: "/solutions/analytics" },
    { label: "Talent Acquisition", href: "/solutions/talent" },
  ],
  services: [
    { label: "Consulting", href: "/services/consulting" },
    { label: "Implementation", href: "/services/implementation" },
    { label: "Managed Services", href: "/services/managed" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
};

// ─── Social links ─────────────────────────────────────────────────────────────

export const SOCIAL_LINKS = {
  linkedin: "https://linkedin.com/company/yoma-business",
  twitter: "https://twitter.com/yomabusiness",
  youtube: "https://youtube.com/@yomabusiness",
};

// ─── Contact ──────────────────────────────────────────────────────────────────

export const CONTACT = {
  email: "hello@yomabusiness.com",
  phone: "+1 (800) 000-0000",
  address: "YOMA Business Solutions, Corporate HQ",
};
