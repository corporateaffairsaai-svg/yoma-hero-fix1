import { cn } from "@/lib/utils";

type GridCols = 1 | 2 | 3 | 4 | 6 | 12;
type GridGap = "sm" | "md" | "lg" | "xl";

interface GridProps {
  children: React.ReactNode;
  /** Columns at the lg breakpoint (≥1024px). Default: 3 */
  cols?: GridCols;
  /** Columns at the md breakpoint (≥768px). Defaults to half of `cols` */
  colsMd?: GridCols;
  /** Columns on mobile (<768px). Default: 1 */
  colsSm?: GridCols;
  gap?: GridGap;
  className?: string;
  as?: React.ElementType;
}

const colsMap: Record<GridCols, string> = {
  1:  "lg:grid-cols-1",
  2:  "lg:grid-cols-2",
  3:  "lg:grid-cols-3",
  4:  "lg:grid-cols-4",
  6:  "lg:grid-cols-6",
  12: "lg:grid-cols-12",
};

const colsMdMap: Record<GridCols, string> = {
  1:  "md:grid-cols-1",
  2:  "md:grid-cols-2",
  3:  "md:grid-cols-3",
  4:  "md:grid-cols-4",
  6:  "md:grid-cols-6",
  12: "md:grid-cols-12",
};

const colsSmMap: Record<GridCols, string> = {
  1:  "grid-cols-1",
  2:  "grid-cols-2",
  3:  "grid-cols-3",
  4:  "grid-cols-4",
  6:  "grid-cols-6",
  12: "grid-cols-12",
};

const gapMap: Record<GridGap, string> = {
  sm: "gap-4",
  md: "gap-6",
  lg: "gap-8",
  xl: "gap-10 md:gap-12",
};

/**
 * CSS Grid wrapper with responsive column control.
 *
 * @example
 * <Grid cols={3} colsMd={2} colsSm={1} gap="lg">
 *   <Card />
 *   <Card />
 *   <Card />
 * </Grid>
 */
export default function Grid({
  children,
  cols = 3,
  colsMd,
  colsSm = 1,
  gap = "md",
  className,
  as: Tag = "div",
}: GridProps) {
  // Default md columns = half of lg cols, minimum 1
  const resolvedMd = colsMd ?? ((Math.ceil(cols / 2)) as GridCols);

  return (
    <Tag
      className={cn(
        "grid",
        colsSmMap[colsSm],
        colsMdMap[resolvedMd],
        colsMap[cols],
        gapMap[gap],
        className
      )}
    >
      {children}
    </Tag>
  );
}
