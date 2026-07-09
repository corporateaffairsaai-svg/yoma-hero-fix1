import { cn } from "@/lib/utils";
import type { ContainerWidth } from "@/types";

interface ContainerProps {
  children: React.ReactNode;
  width?: ContainerWidth;
  className?: string;
  as?: React.ElementType;
}

const widthMap: Record<ContainerWidth, string> = {
  sm:    "max-w-2xl",       // 672px  — modals, forms
  prose: "max-w-3xl",       // 768px  — blog posts
  md:    "max-w-4xl",       // 896px  — focused content
  lg:    "max-w-6xl",       // 1152px — standard sections
  xl:    "max-w-7xl",       // 1280px — full-width sections
  full:  "max-w-none",      // no cap — edge-to-edge
};

/**
 * Constrains content to a max-width and centers it with horizontal padding.
 * Every section in the site uses this as its inner wrapper.
 *
 * @example
 * <Container width="lg">…</Container>
 */
export default function Container({
  children,
  width = "xl",
  className,
  as: Tag = "div",
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "w-full mx-auto px-4 sm:px-6 lg:px-8",
        widthMap[width],
        className
      )}
    >
      {children}
    </Tag>
  );
}
