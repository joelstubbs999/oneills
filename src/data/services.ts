export type Service = {
  slug: string;
  title: string;
  description: string;
  featured: boolean;
};

// The first two are the flier's own "specialist" framing — structural
// groundworks and drainage. The remaining four are the practical range the
// same crew delivers, presented as a secondary tier rather than six
// identical boxes. See THEME.md for the reasoning.
export const services: Service[] = [
  {
    slug: "structural-groundworks",
    title: "Structural Groundworks & Foundations",
    description:
      "Deep trench foundations, footings and oversites for extensions and self-build projects, dug and set to the engineer's specification and signed off against building regs. This is the part of the job that has to pass inspection before the build can move on, so it gets done properly the first time.",
    featured: true,
  },
  {
    slug: "drainage-systems",
    title: "Drainage Systems",
    description:
      "Soakaways, drainage pipework and connections installed to standard, so surface water and waste have somewhere proper to go once the building's finished. Poor drainage causes problems years down the line, and dealing with it properly at the groundworks stage is what stops that happening.",
    featured: true,
  },
  {
    slug: "driveways-block-paving",
    title: "Driveways & Block Paving",
    description:
      "Block paved driveways laid to a proper fall and edged with kerbing, so water drains away instead of pooling. Herringbone and other patterns available, finished neatly against existing brickwork and boundaries.",
    featured: false,
  },
  {
    slug: "patios-landscaping",
    title: "Patios & Garden Landscaping",
    description:
      "Patios, pathways and full garden makeovers, including turfing, borders, and concrete or paved areas laid out to suit how the garden's actually used. A tired or overgrown back garden turned into a finished, usable space.",
    featured: false,
  },
  {
    slug: "brickwork-repointing",
    title: "Brickwork & Repointing",
    description:
      "Chimney rebuilds, repointing and brick repairs carried out to match existing work, from roof-level chimney stacks down to garden walls and steps.",
    featured: false,
  },
  {
    slug: "steps-ramps-concrete",
    title: "Steps, Ramps & Concrete Work",
    description:
      "Ramped entrances, altered steps, and concrete bases for sheds and outbuildings. Built level and solid, and finished tidy.",
    featured: false,
  },
];
