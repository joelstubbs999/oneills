import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { galleryImages } from "@/data/gallery";

export function Gallery() {
  return (
    <section id="gallery" className="bg-stone-2 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Gallery"
          heading="Recent work."
          description="Real jobs, photographed on site — driveways, drainage, gardens and brickwork, plus the groundwork that comes before it."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image) => (
            <figure
              key={image.src}
              className="frame-corners group relative overflow-hidden border border-line"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/90 to-transparent px-4 pb-3 pt-10">
                  <figcaption className="font-display text-sm font-semibold uppercase tracking-[0.1em] text-stone">
                    {image.caption}
                  </figcaption>
                </div>
              </div>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
