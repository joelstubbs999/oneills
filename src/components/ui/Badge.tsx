import { cn } from "@/lib/utils";

export function Badge({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border px-3 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.12em]",
        tone === "light"
          ? "border-charcoal/20 text-charcoal"
          : "border-stone/25 text-stone",
        className,
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          tone === "light" ? "bg-green" : "bg-green",
        )}
        aria-hidden="true"
      />
      {children}
    </span>
  );
}
