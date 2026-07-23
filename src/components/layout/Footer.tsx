import { Container } from "@/components/ui/Container";
import { DimensionRule } from "@/components/ui/DimensionRule";
import { navLinks, site } from "@/data/site";
import { services } from "@/data/services";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line-dark bg-charcoal text-stone">
      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="font-display text-2xl font-bold uppercase tracking-wide">
              O&apos;Neill{" "}
              <span className="text-brick">Construction Services</span>
            </p>
            <DimensionRule tone="stone" className="my-4" width="3rem" />
            <p className="max-w-sm text-sm leading-relaxed text-stone/70">
              {site.tagline}
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.12em] text-stone/50">
              {site.legalName} · {site.serviceArea} · Fully insured
            </p>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-stone/60">
              Navigate
            </p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-stone/80 hover:text-brick"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-stone/60">
              Services
            </p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {services.slice(0, 4).map((service) => (
                <li key={service.slug}>
                  <a
                    href="#services"
                    className="text-sm text-stone/80 hover:text-brick"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line-dark pt-6 text-sm text-stone/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href={site.phoneHref} className="hover:text-brick">
              {site.phone}
            </a>
            <a href={site.emailHref} className="hover:text-brick">
              {site.email}
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
