// Core business details. Phone is the primary CTA throughout the site —
// see the parent brief. Years trading was not supplied and should not be
// invented; confirm with Shane and update here once known.

export const site = {
  name: "O'Neill Construction Services",
  legalName: "O'Neill Construction Services LTD",
  shortName: "O'Neill Construction",
  phone: "07500 537196",
  phoneHref: "tel:+447500537196",
  email: "oneillconstructionserv@hotmail.com",
  emailHref: "mailto:oneillconstructionserv@hotmail.com",
  founder: "Shane",
  crew: ["Shane", "Billy", "Alex"],
  tagline:
    "Structural groundworks, drainage, driveways and patios. Done properly, start to finish.",
  town: "Swindon",
  serviceArea: "Swindon and the surrounding areas",
  areaNote: "Covering Swindon and the surrounding areas.",
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
] as const;

export const trustBadges = [
  "Fully insured",
  "5-star rated",
  "Free quotes",
] as const;
