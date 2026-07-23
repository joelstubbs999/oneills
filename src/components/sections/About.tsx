import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";

export function About() {
  return (
    <section id="about" className="bg-stone py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_1fr] lg:items-center lg:gap-16">
          <div className="frame-corners mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-line">
              <Image
                src="/images/gallery/team-shane-billy.jpg"
                alt="Shane and Billy from O'Neill Construction Services on site"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="About O'Neill"
              heading="One crew, from first dig to last slab."
              tone="dark"
            />

            <div className="mt-6 flex flex-col gap-4 text-base leading-relaxed text-charcoal/85 sm:text-lg">
              <p>
                O&apos;Neill Construction Services is run by Shane, working
                alongside a small, steady team that includes Billy and Alex,
                covering Swindon and the surrounding areas. Most companies
                split a build across different trades: one lot for the
                groundwork nobody sees once the walls go up, another for the
                driveway or patio that finishes it off. O&apos;Neill does
                both.
              </p>
              <p>
                Deep trench foundations and drainage runs for an extension
                are checked against the engineer&apos;s spec and signed off
                against building regs. The same crew that digs them will
                often come back a few weeks later to lay the driveway or
                patio that finishes the job, so customers deal with one point
                of contact from the first dig to the last slab.
              </p>
              <p>
                The reviews cover the rest: turning up, doing the job
                properly, leaving the site clean, and pricing it fairly.
                Several customers have gone back to O&apos;Neill for a second
                and third project rather than get quotes elsewhere.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Badge>Fully insured</Badge>
              <Badge>Engineer-spec &amp; regs compliant</Badge>
              <Badge>Free quotes</Badge>
            </div>

            <div className="mt-8">
              <Button href="#contact" variant="outline">
                Get in touch to talk through your project
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
