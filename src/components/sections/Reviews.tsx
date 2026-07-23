import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";

function Stars() {
  return (
    <div className="flex gap-1 text-brick" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M10 1.5l2.6 5.4 5.9.7-4.3 4.1 1.1 5.9L10 14.8l-5.3 2.8 1.1-5.9L1.5 7.6l5.9-.7L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="bg-stone py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Reviews"
          heading="What people say after Shane's been round."
          description="Every job we take on ends with the site clean and the customer able to describe exactly what they got for their money."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="flex flex-col gap-4 border border-line bg-white/50 p-6"
            >
              <Stars />
              <blockquote className="flex-1 text-[15px] leading-relaxed text-charcoal/85">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="border-t border-line pt-3 text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                {t.attribution} <span aria-hidden="true">&middot;</span>{" "}
                {t.source}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
