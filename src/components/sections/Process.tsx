import { Container } from "@/components/ui/Container";
import { DimensionRule } from "@/components/ui/DimensionRule";
import { processSteps } from "@/data/process";

export function Process() {
  return (
    <section className="border-y border-line bg-stone-2 py-16 sm:py-20">
      <Container>
        <div className="mb-10 flex items-center gap-3">
          <DimensionRule tone="brick" width="3.5rem" />
          <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-brick">
            How it works
          </span>
        </div>

        <div className="grid gap-10 sm:grid-cols-3 sm:gap-6">
          {processSteps.map((step, index) => (
            <div key={step.number} className="relative flex flex-col gap-3">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-4xl font-bold text-brick">
                  {step.number}
                </span>
                <h3 className="font-display text-2xl font-bold text-charcoal">
                  {step.title}
                </h3>
              </div>
              <p className="text-base leading-relaxed text-muted">
                {step.description}
              </p>

              {index < processSteps.length - 1 ? (
                <span
                  className="pointer-events-none absolute right-[-1.5rem] top-4 hidden h-px w-6 bg-charcoal/25 sm:block"
                  aria-hidden="true"
                />
              ) : null}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
