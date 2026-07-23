// Real, unstaged customer job photos. Do not add stock imagery here.
//
// Note: public/images/gallery/rear-extension-patio.jpg is, on inspection,
// a copy of the promotional flier graphic rather than a job photo — it has
// been left out of this list rather than presented as a genuine site photo.
// Flag this to Shane; if he has the actual rear-extension/bifold/patio photo
// it referred to, add it back in here.

export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
};

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/gallery/driveway-block-paving-herringbone.jpg",
    alt: "Herringbone block-paved driveway mid-installation with kerb edging",
    caption: "Herringbone block-paved driveway",
  },
  {
    src: "/images/gallery/drainage-trench-pipework.jpg",
    alt: "Drainage trench with pipework connections mid-installation",
    caption: "Drainage run, pipework mid-install",
  },
  {
    src: "/images/gallery/patio-garden-landscaping.jpg",
    alt: "Finished rear garden with patio, pathway and lawn",
    caption: "Garden landscaping, patio & turf",
  },
  {
    src: "/images/gallery/porch-brickwork-entrance.jpg",
    alt: "New brick porch entrance corner with composite door",
    caption: "Brick porch & entrance rebuild",
  },
  {
    src: "/images/gallery/chimney-rebuild-repoint.jpg",
    alt: "Rebuilt chimney stack on scaffold with new brickwork and pointing",
    caption: "Chimney stack rebuild & repoint",
  },
  {
    src: "/images/gallery/composite-front-door-install.jpg",
    alt: "Finished composite front door with block-paved approach",
    caption: "Composite front door & paving",
  },
];
