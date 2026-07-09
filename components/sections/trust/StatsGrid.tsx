import { Building2, Users, CheckCircle2, Target, MapPin, Headphones } from "lucide-react";
import StatCard, { type StatCardData } from "./StatCard";

// ── LOCKED STATS from YOMA_Homepage_Content_v4.docx ──
const STATS: StatCardData[] = [
  {
    numericValue: 40000,
    suffix: "+",
    label: "Pre-Screened Profiles",
    sub: "Verified talent database",
    icon: <Users className="w-5 h-5" />,
    accentColor: "#2E7CF6",
    accentBg: "rgba(46,124,246,0.12)",
  },
  {
    numericValue: 6000,
    suffix: "+",
    label: "Offers Made Annually",
    sub: "Across all service lines",
    icon: <CheckCircle2 className="w-5 h-5" />,
    accentColor: "#F7941D",
    accentBg: "rgba(247,148,29,0.12)",
  },
  {
    numericValue: 160,
    suffix: "+",
    label: "Clients Served",
    sub: "Fortune 500 & enterprises",
    icon: <Building2 className="w-5 h-5" />,
    accentColor: "#2E7CF6",
    accentBg: "rgba(46,124,246,0.12)",
  },
  {
    numericValue: 330,
    suffix: "+",
    label: "Deployment Locations",
    sub: "Pan-India coverage",
    icon: <MapPin className="w-5 h-5" />,
    accentColor: "#F7941D",
    accentBg: "rgba(247,148,29,0.12)",
  },
  {
    numericValue: 8000,
    suffix: "+",
    label: "Interviews Conducted",
    sub: "Annually across all roles",
    icon: <Headphones className="w-5 h-5" />,
    accentColor: "#2E7CF6",
    accentBg: "rgba(46,124,246,0.12)",
  },
  {
    numericValue: null,
    suffix: "24h",
    label: "Gig Deployment",
    sub: "Via My Dehari platform",
    icon: <Target className="w-5 h-5" />,
    accentColor: "#F7941D",
    accentBg: "rgba(247,148,29,0.12)",
  },
];

export default function StatsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6" role="list" aria-label="YOMA key statistics">
      {STATS.map((stat, i) => (
        <div key={stat.label} role="listitem">
          <StatCard data={stat} delay={0.07 * i} />
        </div>
      ))}
    </div>
  );
}
