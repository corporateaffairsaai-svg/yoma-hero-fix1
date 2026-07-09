import {
  Brain,
  UserPlus,
  Users,
  DollarSign,
  Shield,
  FileCheck,
} from "lucide-react";
import SolutionCard, { type SolutionCardData } from "./SolutionCard";

// ─── Solution card data ───────────────────────────────────────────────────────
// Accent colours derived from YOMA brand:
//   Primary:   #2E7CF6 (YOMA blue)
//   Accent:    #F7941D (YOMA orange)
//   Supporting: blues/greens/purples that complement without clashing

const SOLUTIONS: SolutionCardData[] = [
  {
    icon: <Brain className="w-6 h-6" />,
    title: "AI Workforce Platform",
    description:
      "Machine-learning models match the right candidate to every role in real time. Continuous model improvement cuts time-to-fill by up to 67%.",
    badge: "AI-Powered",
    href: "/solutions/ai-platform",
    accentColor: "#2E7CF6",
    accentBg: "rgba(46,124,246,0.15)",
  },
  {
    icon: <UserPlus className="w-6 h-6" />,
    title: "Permanent Hiring",
    description:
      "Full-cycle executive search and volume hiring backed by India's largest proprietary talent graph of 8M+ verified professionals.",
    badge: "8M+ Talent",
    href: "/solutions/permanent-hiring",
    accentColor: "#2E7CF6",
    accentBg: "rgba(46,124,246,0.12)",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Managed Staffing",
    description:
      "On-demand contractual workforce with SLA-backed deployment in 48 hours. YOMA owns the complete employment lifecycle end-to-end.",
    badge: "48hr Deploy",
    href: "/solutions/managed-staffing",
    accentColor: "#F7941D",
    accentBg: "rgba(247,148,29,0.13)",
  },
  {
    icon: <DollarSign className="w-6 h-6" />,
    title: "Payroll Management",
    description:
      "Automated, compliant payroll for full-time and contractual workforces — 98.2% accuracy across 150+ cities and all statutory categories.",
    badge: "98.2% Accuracy",
    href: "/solutions/payroll",
    accentColor: "#2E7CF6",
    accentBg: "rgba(46,124,246,0.12)",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Compliance & Statutory",
    description:
      "PF, ESI, PT, LWF, and all labour-law filings managed end-to-end with auto-updates when regulations change — eliminating penalty risk.",
    badge: "Zero Penalty",
    href: "/solutions/compliance",
    accentColor: "#F7941D",
    accentBg: "rgba(247,148,29,0.12)",
  },
  {
    icon: <FileCheck className="w-6 h-6" />,
    title: "Background Verification",
    description:
      "AI-accelerated BGV covering criminal, education, employment history, and global watchlists with results delivered in 24–72 hours.",
    badge: "24hr TAT",
    href: "/solutions/bgv",
    accentColor: "#2E7CF6",
    accentBg: "rgba(46,124,246,0.12)",
  },
];

/**
 * SolutionsGrid
 * Responsive 3-column grid with staggered Framer Motion entrances.
 */
export default function SolutionsGrid() {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
      role="list"
      aria-label="YOMA platform solutions"
    >
      {SOLUTIONS.map((solution, i) => (
        <div key={solution.title} role="listitem">
          <SolutionCard data={solution} delay={0.06 * i} />
        </div>
      ))}
    </div>
  );
}
