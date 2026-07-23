import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/ui/Container";
import { DimensionRule } from "@/components/ui/DimensionRule";
import { site, trustBadges } from "@/data/site";

export function Contact() {
  return (
    <section id="contact" className="bg-charcoal py-20 text-stone sm:py-28">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <DimensionRule tone="brick" width="3.5rem" />
              <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-brick">
                Contact
              </span>
            </div>

            <h2 className="font-display text-4xl font-bold leading-[1.05] sm:text-5xl">
              Get a free quote from Shane
            </h2>

            <p className="mt-6 max-w-md text-base leading-relaxed text-stone/80 sm:text-lg">
              Send over what you&apos;re planning, whether that&apos;s an
              extension, a new drive, a patio, or a drainage problem that
              needs sorting, and Shane will get back to you with honest
              pricing and a realistic timeframe.
            </p>

            <div className="mt-8 flex flex-col gap-4">
              <a
                href={site.phoneHref}
                className="font-display text-3xl font-bold text-stone hover:text-brick sm:text-4xl"
              >
                {site.phone}
              </a>
              <a
                href={site.emailHref}
                className="text-base text-stone/80 hover:text-brick"
              >
                {site.email}
              </a>
            </div>

            <p className="mt-6 max-w-md text-sm text-stone/60">
              {site.areaNote} Call now, or send an enquiry and most quotes
              are turned around within a day or two.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-line-dark pt-6">
              {trustBadges.map((badge) => (
                <span
                  key={badge}
                  className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.1em] text-stone/70"
                >
                  <span className="h-1.5 w-1.5 bg-green-deep ring-1 ring-stone/40" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="border border-line-dark bg-charcoal-soft p-6 sm:p-10">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
