import Link from "next/link";

const ANALYTICS_NAV = [
  { href: "/platform/analytics/ceo",       label: "CEO Overview"   },
  { href: "/platform/analytics/sales",     label: "Sales"          },
  { href: "/platform/analytics/hr",        label: "HR"             },
  { href: "/platform/analytics/operations",label: "Operations"     },
  { href: "/platform/analytics/finance",   label: "Finance"        },
];

export default function AnalyticsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Sub-nav */}
      <div
        className="flex items-center gap-1 px-6 py-2 shrink-0 overflow-x-auto"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", background: "rgba(10,22,40,0.95)" }}
      >
        {ANALYTICS_NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="px-4 py-2 rounded-lg text-[13px] font-medium text-white/50 hover:text-white/80 hover:bg-white/5 transition-all whitespace-nowrap"
          >
            {item.label}
          </Link>
        ))}
      </div>
      <div className="flex-1 overflow-hidden">{children}</div>
    </div>
  );
}
