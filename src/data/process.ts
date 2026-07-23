export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Enquire",
    description:
      "Call Shane directly or send over what you're planning — an extension, a new drive, a patio, or a drainage problem that needs sorting.",
  },
  {
    number: "02",
    title: "Site visit & quote",
    description:
      "Shane comes out to look at the job in person and gives you honest pricing and a realistic timeframe, usually within a day or two.",
  },
  {
    number: "03",
    title: "Work starts",
    description:
      "The crew turns up, does the job to spec, and leaves the site clean. One point of contact from the first dig to the last slab.",
  },
];
