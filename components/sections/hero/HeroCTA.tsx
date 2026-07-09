import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface HeroCTAProps {
  className?: string;
}

/**
 * HeroCTA — Primary solid blue + secondary white outline.
 * No glow shadows. Enterprise clean style.
 */
export default function HeroCTA({ className }: HeroCTAProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3 sm:gap-4", className)}>
      <Button asChild variant="primary" size="lg">
        <Link href="/demo" className="flex items-center gap-2">
          Book a Free Demo
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </Button>

      <Button
        asChild
        variant="ghost"
        size="lg"
        className="text-white/75 hover:text-white hover:bg-white/8 border border-white/20 hover:border-white/35"
      >
        <Link href="/solutions">
          Explore Solutions
        </Link>
      </Button>
    </div>
  );
}
