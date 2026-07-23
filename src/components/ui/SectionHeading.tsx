import { cn } from "@/lib/utils";
import { DimensionRule } from "./DimensionRule";

export function SectionHeading({
  eyebrow,
  heading,
  description,
  tone = "dark",
  align = "left",
  className,
}: {
  eyebrow: string;
  heading: string;
  description?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
}) {
  const isLight = tone === "light";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3",
          align === "center" && "flex-col gap-2",
        )}
      >
        <DimensionRule tone={isLight ? "stone" : "brick"} width="3.5rem" />
        <span
          className={cn(
            "font-display text-sm font-semibold uppercase tracking-[0.2em]",
            isLight ? "text-stone/80" : "text-brick",
          )}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className={cn(
          "font-display text-4xl font-bold leading-[1.05] sm:text-5xl",
          isLight ? "text-stone" : "text-charcoal",
        )}
      >
        {heading}
      </h2>
      {description ? (
        <p
          className={cn(
            "max-w-xl text-base leading-relaxed sm:text-lg",
            isLight ? "text-stone/80" : "text-muted",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
