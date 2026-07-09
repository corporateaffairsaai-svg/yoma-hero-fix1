"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const LOGOS = [
  { name: "Amazon"        },
  { name: "Infosys"       },
  { name: "Wipro"         },
  { name: "Tata Group"    },
  { name: "Bajaj Finserv" },
  { name: "Mahindra"      },
  { name: "ICICI Bank"    },
  { name: "HCL Tech"      },
];
const LOOP = [...LOGOS, ...LOGOS];

export default function HeroTrustedBy({ className }: { className?: string }) {
  return (
    <div className={cn("space-y-3", className)}>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.15 }}
        className="text-center text-[10px] font-medium uppercase tracking-[0.18em] text-white/28"
      >
        Trusted by India&apos;s leading enterprises
      </motion.p>

      <div className="relative overflow-hidden" role="list" aria-label="Client organisations">
        <div aria-hidden="true" className="absolute inset-y-0 left-0 w-16 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, #071426, transparent)" }} />
        <div aria-hidden="true" className="absolute inset-y-0 right-0 w-16 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, #071426, transparent)" }} />

        <div
          aria-hidden="true"
          className="flex items-center gap-10 w-max motion-safe:animate-[marquee_30s_linear_infinite] hover:[animation-play-state:paused]"
        >
          {LOOP.map((logo, i) => (
            <span
              key={`${logo.name}-${i}`}
              className="text-sm font-semibold whitespace-nowrap select-none cursor-default transition-colors duration-200"
              style={{ color: "rgba(255,255,255,0.22)", fontFamily: "var(--font-sans)", letterSpacing: "-0.01em" }}
            >
              {logo.name}
            </span>
          ))}
        </div>

        <ul className="sr-only">
          {LOGOS.map(l => <li key={l.name}>{l.name}</li>)}
        </ul>
      </div>
    </div>
  );
}
