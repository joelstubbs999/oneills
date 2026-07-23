import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DimensionRule } from "@/components/ui/DimensionRule";
import { site, trustBadges } from "@/data/site";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-charcoal">
      <div className="absolute inset-0">
        <Image
          src="/images/gallery/extension-bifold-patio.jpg"
          alt="Completed rear extension with bifold doors and patio, built by O'Neill Construction Services"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/20 to-transparent" />
      </div>

      <Container className="relative flex min-h-[88vh] flex-col justify-end gap-8 py-16 sm:min-h-[80vh] sm:py-20">
        <div className="max-w-2xl">
          <div className="mb-5 flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <DimensionRule tone="brick" width="3.5rem" />
              <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-brick">
                Structural Groundworks &amp; Drainage Specialists
              </span>
            </div>
            <span className="pl-[4.25rem] font-display text-sm font-semibold uppercase tracking-[0.2em] text-stone/60">
              {site.serviceArea}
            </span>
          </div>

          <h1 className="font-display text-5xl font-bold leading-[1.02] text-stone sm:text-6xl md:text-7xl">
            The groundwork has to be right before anything else can start.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-stone/85 sm:text-lg">
            O&apos;Neill Construction Services handles the foundations,
            drainage and structural groundwork behind extensions and
            self-builds across Swindon and the surrounding areas, plus the
            driveways, patios and brickwork that finish a property off.
            Engineer-spec and building-regs compliant, every time.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={site.phoneHref} size="lg" variant="primary">
              Call Shane — {site.phone}
            </Button>
            <Button href="#contact" size="lg" variant="outline-light">
              Get a free quote
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-stone/15 pt-6">
            {trustBadges.map((badge) => (
              <span
                key={badge}
                className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.1em] text-stone/80"
              >
                <span className="h-1.5 w-1.5 bg-green-deep ring-1 ring-stone/40" />
                {badge}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
