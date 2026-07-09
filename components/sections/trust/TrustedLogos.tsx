"use client";

import { motion } from "framer-motion";

// ── LOCKED CLIENT LOGOS from YOMA_Homepage_Content_v4.docx ───────────────────
const LOGOS = [
  { name: "Dabur"          },
  { name: "Marico"         },
  { name: "Body Cupid"     },
  { name: "Blinkit"        },
  { name: "Britannia"      },
  { name: "Myntra"         },
  { name: "L\u2019Oreal"   },
  { name: "Kimberly-Clark" },
  { name: "Freecharge"     },
  { name: "Zomato"         },
  { name: "Bajaj Corp"     },
  { name: "Pocket FM"      },
  { name: "Paytm"          },
];
const LOOP = [...LOGOS, ...LOGOS];

interface TrustedLogosProps {
  className?: string;
}

export default function TrustedLogos({ className }: TrustedLogosProps) {
  return (
    <div className={className}>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-[rgba(255,255,255,0.22)] mb-5"
      >
        Trusted by India&apos;s most recognised brands
      </motion.p>

      {/* Top accent line */}
      <div
        className="w-full h-px mb-6"
        style={{ background: "linear-gradient(to right, transparent, rgba(46,124,246,0.28), rgba(247,148,29,0.18), transparent)" }}
        aria-hidden="true"
      />

      <div className="relative overflow-hidden" role="list" aria-label="Client organisations">
        {/* Edge fades */}
        <div
          className="absolute inset-y-0 left-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, var(--color-surface-950), transparent)" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-y-0 right-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, var(--color-surface-950), transparent)" }}
          aria-hidden="true"
        />

        {/* Marquee track */}
        <div
          aria-hidden="true"
          className="flex items-center gap-10 w-max"
          style={{ animation: "marquee 34s linear infinite" }}
        >
          {LOOP.map((logo, i) => (
            <span
              key={`${logo.name}-${i}`}
              className="text-[13px] font-bold whitespace-nowrap select-none cursor-default transition-all duration-300 hover:text-white/65"
              style={{
                color: "rgba(255,255,255,0.20)",
                fontFamily: "var(--font-sans)",
                letterSpacing: "-0.01em",
              }}
            >
              {logo.name}
            </span>
          ))}
        </div>

        {/* Accessible list (screen readers only) */}
        <ul className="sr-only">
          {LOGOS.map((l) => <li key={l.name}>{l.name}</li>)}
        </ul>
      </div>

      {/* Bottom accent line */}
      <div
        className="w-full h-px mt-6"
        style={{ background: "linear-gradient(to right, transparent, rgba(247,148,29,0.22), rgba(46,124,246,0.22), transparent)" }}
        aria-hidden="true"
      />
    </div>
  );
}
