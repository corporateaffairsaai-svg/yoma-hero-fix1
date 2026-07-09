import Image from "next/image";
import { Link2, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TeamCardData } from "@/types";

interface TeamCardProps {
  data: TeamCardData;
  className?: string;
}

/**
 * Team member card for the leadership / About Us section.
 * Shows portrait, name, role, optional bio, and social links.
 * linkedinUrl → Link2 icon   |   twitterUrl → ExternalLink icon
 */
export default function TeamCard({ data, className }: TeamCardProps) {
  const { name, role, bio, avatarUrl, linkedinUrl, twitterUrl } = data;

  return (
    <article
      className={cn(
        "group flex flex-col",
        "bg-[var(--color-background)]",
        "border border-[var(--color-border)]",
        "rounded-[var(--radius-2xl)]",
        "overflow-hidden",
        "transition-all duration-[var(--duration-slow)]",
        "hover:shadow-[var(--shadow-lg)]",
        className
      )}
    >
      {/* Avatar */}
      <div className="relative aspect-[4/3] bg-[var(--color-background-muted)] overflow-hidden">
        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt={`Photo of ${name}`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
          />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="text-5xl font-bold text-[var(--color-surface-300)]">
              {name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)}
            </span>
          </div>
        )}

        {/* Social links overlay — slides up on hover */}
        {(linkedinUrl || twitterUrl) && (
          <div
            className={cn(
              "absolute inset-x-0 bottom-0",
              "flex justify-end gap-2 p-3",
              "translate-y-full group-hover:translate-y-0",
              "transition-transform duration-300",
              "bg-gradient-to-t from-black/60 to-transparent"
            )}
          >
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} on LinkedIn`}
                className={cn(
                  "flex items-center justify-center w-8 h-8",
                  "rounded-full bg-white/20 backdrop-blur-sm",
                  "text-white hover:bg-white hover:text-[#0A66C2]",
                  "transition-colors duration-150"
                )}
              >
                <Link2 className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            {twitterUrl && (
              <a
                href={twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} on X / Twitter`}
                className={cn(
                  "flex items-center justify-center w-8 h-8",
                  "rounded-full bg-white/20 backdrop-blur-sm",
                  "text-white hover:bg-white hover:text-black",
                  "transition-colors duration-150"
                )}
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 p-5">
        <p className="text-base font-semibold font-[var(--font-sans)] text-[var(--color-foreground)]">
          {name}
        </p>
        <p className="mt-0.5 text-sm text-[var(--color-brand-500)] font-medium">
          {role}
        </p>
        {bio && (
          <p className="mt-3 text-sm text-[var(--color-foreground-muted)] leading-relaxed line-clamp-3">
            {bio}
          </p>
        )}
      </div>
    </article>
  );
}
