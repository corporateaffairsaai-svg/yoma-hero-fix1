// ─── Common prop shapes ───────────────────────────────────────────────────────

export interface BaseProps {
  className?: string;
  id?: string;
}

export interface ChildrenProps {
  children: React.ReactNode;
}

// ─── Navigation ───────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
  isExternal?: boolean;
  badge?: string;
}

// ─── Content primitives ───────────────────────────────────────────────────────

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BadgeVariant {
  variant: "ai" | "new" | "featured" | "default";
  label: string;
}

// ─── Card data shapes ─────────────────────────────────────────────────────────

export interface ServiceCardData {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  tags?: string[];
}

export interface IndustryCardData {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  stat?: string;
  statLabel?: string;
}

export interface TestimonialCardData {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatarUrl?: string;
  rating?: number;
}

export interface TeamCardData {
  name: string;
  role: string;
  bio?: string;
  avatarUrl?: string;
  linkedinUrl?: string;
  twitterUrl?: string;
}

export interface BlogCardData {
  title: string;
  excerpt: string;
  slug: string;
  coverUrl?: string;
  author: string;
  publishedAt: string;
  readTime: string;
  category: string;
}

export interface StatisticCardData {
  value: string;
  label: string;
  description?: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
}

export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingCardData {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: PricingFeature[];
  ctaLabel: string;
  ctaHref: string;
  isFeatured?: boolean;
  badge?: string;
}

// ─── Animation ────────────────────────────────────────────────────────────────

export type AnimationVariant =
  | "fadeUp"
  | "fadeIn"
  | "scaleIn"
  | "slideLeft"
  | "slideRight";

export interface AnimationProps {
  delay?: number;
  duration?: number;
  once?: boolean;
  className?: string;
  children: React.ReactNode;
}

// ─── Section / Layout ─────────────────────────────────────────────────────────

export type SectionSpacing = "none" | "sm" | "md" | "lg" | "xl";
export type ContainerWidth = "sm" | "md" | "lg" | "xl" | "full" | "prose";

export interface SectionHeaderData {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
}
