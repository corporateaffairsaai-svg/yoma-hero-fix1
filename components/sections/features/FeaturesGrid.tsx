import { Brain, UserPlus, DollarSign, Shield, Users, FileCheck } from "lucide-react";
import FeatureCard, { type FeatureCardData } from "./FeatureCard";

/**
 * YOMA Brand-compliant feature card data.
 * Icons: YOMA Blue (#2E7CF6)
 * Orange (#F7941D) used only for the accent card (AI Platform)
 * Avoid green, purple, pink, cyan
 */
const FEATURES: FeatureCardData[] = [
  {
    icon: <Brain className="w-6 h-6" />,
    title: "AI Workforce Platform",
    description: "Machine-learning models match the right talent to every role — cutting time-to-fill by up to 67% with continuous model improvement.",
    href: "/solutions/ai-platform",
    accentColor: "#F7941D",           // orange — AI flagship
    accentBg: "rgba(247,148,29,0.10)",
  },
  {
    icon: <UserPlus className="w-6 h-6" />,
    title: "Permanent Hiring",
    description: "Full-cycle executive search and volume hiring, powered by India's largest proprietary talent graph of 8M+ verified professionals.",
    href: "/solutions/permanent-hiring",
    accentColor: "#2E7CF6",           // primary blue
    accentBg: "rgba(46,124,246,0.12)",
  },
  {
    icon: <DollarSign className="w-6 h-6" />,
    title: "Payroll Management",
    description: "Automated, compliant payroll processing for full-time and contractual workforces — 98.2% accuracy across 150+ cities.",
    href: "/solutions/payroll",
    accentColor: "#2E7CF6",
    accentBg: "rgba(46,124,246,0.12)",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Compliance & Statutory",
    description: "PF, ESI, PT, LWF, and all labour-law filings handled end-to-end. Auto-updates when regulations change — zero penalty risk.",
    href: "/solutions/compliance",
    accentColor: "#F7941D",           // orange — compliance urgency
    accentBg: "rgba(247,148,29,0.10)",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Managed Staffing",
    description: "On-demand contractual workforce with SLA-backed deployment in 48 hours. We own the complete employment lifecycle.",
    href: "/solutions/managed-staffing",
    accentColor: "#2E7CF6",
    accentBg: "rgba(46,124,246,0.12)",
  },
  {
    icon: <FileCheck className="w-6 h-6" />,
    title: "Background Verification",
    description: "AI-accelerated BGV covering criminal, education, employment history, and global watchlists — results in 24–72 hours.",
    href: "/solutions/bgv",
    accentColor: "#2E7CF6",
    accentBg: "rgba(46,124,246,0.12)",
  },
];

export default function FeaturesGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6" role="list" aria-label="YOMA platform features">
      {FEATURES.map((feature, i) => (
        <div key={feature.title} role="listitem">
          <FeatureCard data={feature} delay={0.05 * i} />
        </div>
      ))}
    </div>
  );
}
