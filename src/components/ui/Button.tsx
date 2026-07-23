import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "outline-light" | "ghost";
  size?: "md" | "lg";
  className?: string;
  external?: boolean;
};

const base =
  "inline-flex items-center justify-center gap-2 font-display uppercase tracking-wide font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brick";

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-brick text-stone hover:bg-brick-dark",
  outline:
    "border border-charcoal text-charcoal hover:bg-charcoal hover:text-stone",
  "outline-light":
    "border border-stone/60 text-stone hover:bg-stone hover:text-charcoal",
  ghost: "text-charcoal hover:text-brick",
};

const sizes = {
  md: "px-5 py-3 text-[15px]",
  lg: "px-7 py-4 text-base",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external,
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (external || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
