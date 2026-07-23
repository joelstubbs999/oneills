# O'Neill Construction Services — design system

Small groundworks & construction outfit, run by Shane with Billy and Alex. Call-first
business — the phone number is the primary CTA on every screen. Keep this spec in
mind for any future edits so the site stays consistent.

## Positioning

Structural groundworks & drainage (footings, oversites, drainage, engineer specs,
building regs) is the specialist core — it's what the flier leads with. Driveways,
patios, landscaping, brickwork and concrete work are the practical range the same
crew delivers, and get presented as "what the same crew does once the ground's
right," not as a bolt-on. Services section reflects that hierarchy: two featured
cards for the structural core, then a tighter grid for the rest.

## Palette

Derived from the logo's brick red / emerald green, deepened and grounded against the
neutrals actually visible in the job photos (wet slate patio, red brick, dark render
and composite doors) so it reads as a real construction company rather than the
logo-maker's default red-and-green.

| Token | Hex | Use |
|---|---|---|
| `--color-charcoal` | `#1E1B18` | Primary dark surface / body text on light |
| `--color-charcoal-soft` | `#2A2521` | Secondary dark surface (footer, card-on-dark) |
| `--color-brick` | `#A13A2A` | Primary accent — CTAs, links, key numerals |
| `--color-brick-dark` | `#7C2B1E` | Brick hover/active state |
| `--color-green` | `#3C5A44` | Secondary accent, used sparingly (ticks, small labels, icons) |
| `--color-stone` | `#F3EFE7` | Primary light background |
| `--color-stone-2` | `#E9E2D3` | Alternate section background / card fill |
| `--color-line` | `rgba(30,27,24,0.14)` | Hairline borders on light |
| `--color-line-dark` | `rgba(243,239,231,0.16)` | Hairline borders on dark |

Contrast checked: brick-on-stone ~5.8:1, white-on-brick ~6.7:1, charcoal-on-stone
~15:1, green-on-stone ~6.7:1 — all pass WCAG AA for body text.

## Type

- Display / headings / eyebrows: **Barlow Condensed** (600/700/800) — a sturdy,
  slightly technical condensed grotesk. Reads like site signage and stencilled
  hoarding lettering rather than a generic sans. Used uppercase + letter-spaced for
  eyebrows and dimension labels.
- Body: **Inter** (400/500/600) — plain, highly legible workhorse face for copy,
  form fields, captions.
- Two families only, per brief.

## Shape & signature motif

- Sharp corners throughout, no rounded cards/buttons (one exception: nothing —
  stays consistent). Hairline 1px borders, flat surfaces, minimal shadow.
- Signature device: an engineering/site-plan motif — dimension rules (a line with
  tick marks at each end, sometimes carrying a small label) and corner brackets on
  photos, echoing a foundation cross-section or survey drawing. This is specific to
  a groundworks business ("get the bit you can't see right first") rather than a
  generic trade-site flourish. Used under section eyebrows, between process steps,
  and framing key photos — never as full-bleed decoration, always restrained.
- A very low-opacity diagonal hatch texture (`.bg-hatch`) is used behind the two
  featured structural service cards only, evoking cross-section hatching on a
  technical drawing.

## Imagery

- Full-bleed hero photo (real job photo, not stock) with a charcoal gradient for
  text legibility.
- Gallery/about photos get a hairline frame + corner-bracket accents, plain colour
  (no duotone) — the photos are the proof, they don't need a filter.

## Layout rhythm

Hero (full-bleed) → About (split image/text) → Process (compact 3-step strip) →
Services (2 featured + 4-grid, not 6 identical boxes) → Gallery (asymmetric grid) →
Reviews (card grid) → Contact (dark split section: info + form) → Footer.
