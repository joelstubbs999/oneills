import { cn } from "@/lib/utils";

/**
 * The site's recurring "site-plan" signature motif: a dimension line with
 * tick marks at each end, the way a foundation cross-section or survey
 * drawing marks a measurement. Used under section eyebrows and between
 * process steps. Keep it small and quiet — it's a detail, not a decoration.
 */
export function DimensionRule({
  className,
  tone = "brick",
  width = "6rem",
}: {
  className?: string;
  tone?: "brick" | "stone" | "charcoal";
  width?: string;
}) {
  const colorClass =
    tone === "brick"
      ? "bg-brick"
      : tone === "stone"
        ? "bg-stone/70"
        : "bg-charcoal";

  return (
    <span
      className={cn("relative inline-flex h-2 items-center", className)}
      style={{ width }}
      aria-hidden="true"
    >
      <span className={cn("absolute left-0 h-2 w-px", colorClass)} />
      <span className={cn("h-px w-full", colorClass)} />
      <span className={cn("absolute right-0 h-2 w-px", colorClass)} />
    </span>
  );
}
