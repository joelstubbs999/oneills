import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

export function Services() {
  const featured = services.filter((s) => s.featured);
  const rest = services.filter((s) => !s.featured);

  return (
    <section id="services" className="bg-stone py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="What we do"
          heading="Structural work first. Then the finish."
          description="The flier calls it structural groundworks & drainage, and that's the specialist core: the part of the job that has to pass building control before anything else can happen. The same crew also handles the driveways, patios, brickwork and concrete work that finish the property once the ground's right."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {featured.map((service) => (
            <div
              key={service.slug}
              className="bg-hatch relative flex flex-col gap-4 border border-line-dark bg-charcoal p-8 text-stone sm:p-10"
            >
              <ServiceIcon slug={service.slug} className="h-9 w-9 text-brick" />
              <h3 className="font-display text-2xl font-bold sm:text-3xl">
                {service.title}
              </h3>
              <p className="text-base leading-relaxed text-stone/80">
                {service.description}
              </p>
              <a
                href="#contact"
                className="mt-2 inline-flex w-fit items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.12em] text-brick hover:text-stone"
              >
                Ask about this &rarr;
              </a>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-brick">
            The same crew also handles
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((service) => (
              <div
                key={service.slug}
                className="flex flex-col gap-3 border border-line bg-white/40 p-6"
              >
                <ServiceIcon
                  slug={service.slug}
                  className="h-7 w-7 text-brick"
                />
                <h3 className="font-display text-xl font-bold text-charcoal">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex justify-start">
          <Button href="#contact" variant="primary" size="lg">
            Get a free quote
          </Button>
        </div>
      </Container>
    </section>
  );
}
