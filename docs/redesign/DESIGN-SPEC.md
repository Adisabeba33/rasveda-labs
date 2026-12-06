# Rasveda Labs — Obsidian Luxury Edition

Milestone 01 · 3 December 2026 (America/New_York).
Owner brief in this session is authoritative. Scope of this commit: audit, recovery,
references, design tokens, self-hosted typography, primary artwork preparation and
an isolated foundation specimen. This is not acceptance of the final redesign.

## Immutable direction

Reconstruct the approved desktop orbital composition and the six mobile screens.
Preserve photographic stone, titanium, glass, restrained champagne light and black
negative space. No generic landing-page template, orange home palette, neon added
outside product artwork, emoji icons, CSS-ring substitutes, or screenshot-as-page.
Text, navigation, controls and galleries must remain real HTML. Respect reduced
motion and keyboard focus. Preserve every original logo asset byte-for-byte.

The two primary references control different viewports. The additional large-R
poster is supplemental material only: it must not replace the orbital desktop
hero or mobile sphere. The original logo includes a droplet; the generic R in
some reference artwork is not permission to redesign the official glyph.

## Reference geometry

Desktop source: 1024 × 1536. Header about 84px tall. Content left inset about
56px; hero left text about x56–510, sculpture x490–1000, hero floor around y500.
Portfolio eyebrow around y550; heading y580. Large Azimuth image panel from
approximately (20,659) to (1003,946). Two lower columns about 482px wide, gap18px,
row heights about217px. Use these normalized anchors, not literal source pixels
at every screen width. The actual desktop hero reconstruction is M02.

Mobile source: 1200 × 1312, six panels in a 3×2 contact sheet. Panel bounds are
approximately 6–397 / 410–793 / 807–1198 horizontally; top row 1–617, bottom row
630–1274. Panel aspect ratio is not a device safe-area specification. Do not
reproduce the contact-sheet frames, gaps, screenshot borders, or fake phone chrome.
Use each panel's internal composition. The product panel is a separate route;
the other panels map to home/portfolio/category/approach/contact content.

## Tokens and typography

`styles/obsidian/tokens.css` is namespaced and not imported by production pages.
Initial palette is the owner's supplied table, cross-checked visually against the
references. These are starting values, not asserted exact recovered design tokens.

| Role | Value |
| --- | --- |
| Obsidian | #080A0C |
| Charcoal | #101214 |
| Graphite | #191C20 |
| Titanium | #92989F |
| Champagne gold | #C8A675 |
| Platinum | #C5C8CC |
| Ivory | #F0EBE2 |
| Secondary text | #A5A6A8 |
| Border | #343638 |

Cormorant Garamond 500 + true 500 italic are the initial serif candidates;
Inter 400/500 is the sans-serif. Compared to existing Fraunces, Cormorant removes
the rounded display character and gives the reference's finer, high-contrast
strokes. Font identification cannot be proved from a raster screenshot. Retain
candidate status until the final composition's letterforms and line breaks are
reviewed side-by-side. Do not claim an exact font match. Fonts are local WOFF2
with SIL OFL license files, Latin/extended Latin and required punctuation.
Body 16px, labels13px, captions12px; minimum interactive target44px. Desktop display
uses a fluid range46–96px, later tuned per reference. Gold applies to accent
italics, not entire paragraphs. Visible focus remains ivory on dark surfaces.

## Desktop target

Original logo → divider → horizontal Portfolio / Lab / About / Contact navigation.
Hero contains the approved eyebrow, two-line title, italic gold imagination,
company description and outlined Explore Our Work action. The independent
photographic orbital asset must blend into the background; remove any visible
rectangular asset edge during M02 without covering text with an image.

Selected Work: Azimuth full-width; Breaker/Arithmos next row; SŌMA/PULSE next row.
Continue visual expositions for Ingredient.help, Daybreak, LezzGo2, Quantara,
Sianelara, Duke&Lume. Never remove the nine legacy projects to match a five-item
mockup. The intended represented total is11 after Azimuth/Arithmos are added and
validated; legacy site stays at9 until that content migration.

## Six mobile compositions

| Screen | Required composition |
| --- | --- |
| Home | Original logo, menu, compact nav; rim-lit sphere behind multiline serif; gold imagination; concise copy; Explore; factual statistics |
| Our Work | Two-column category artwork: Intelligence & Science, Communication & Social, Personal Systems, Instruments & Navigation, Interactive Entertainment, Art & Culture |
| Product | Real route; back; cinematic image; original icon; name/category/tagline; verified stage; actual project/demo/gallery links; features and limitations |
| Featured | Breaker wide; paired product imagery with short name/category; all existing projects remain discoverable |
| How We Build | Glass cube with original R; compact 01–04 rows: Sense first / Backed by data / Designed for reality / Operated by us |
| What's Next | Sunrise mountain blends to black; New ideas are always in the lab; Pitch us / Join the Lab; existing logo and real contacts/footer |

No reel, demo, screenshot gallery, social profile or store button without real
material/URL. Owner-confirmed contact (6 December 2026): rasvedalabs@gmail.com. No existing social links, contact form, legal pages or integrations were
found in site HTML. Use this address for all contact actions and document missing destinations;
do not invent legal/company registration claims or submit messages during QA.
Conceptual device images must be labeled as software visualizations on product
pages; a radio/compass sculpture is not evidence of a hardware manufacturing business.

## Responsive and performance contract

Review widths1920/1440/1280/1024; tablets768×1024 and1024×768; mobile430/414/393/375/360.
No overflow masking to conceal layout defects. No clipped headings, overlapping
controls or wrong image aspect ratios. Mobile needs its own art direction.

Use real responsive images; first-screen art high priority, later art lazy-loaded;
reserve image dimensions; self-host fonts; no heavy animation library needed.
Respect reduced motion. Lighthouse90/95/95/95 remains a target until measured
on a real Vercel Preview in M07. No performance score is claimed in M01.

## M02 implementation note —4 December2026

Home typography now uses locally served Baskervville400 for the display/wordmark
and Libre Caslon Text400 italic for the wider accent, with Inter for text. The
M01 specimen and its Cormorant candidate stay archived. The header/hero are now
integrated into the branch homepage; see MILESTONE-02.md for actual captures,
comparison, verification and remaining differences. Other sections remain content-
preserved for their own milestones. Current represented project total remains9.
