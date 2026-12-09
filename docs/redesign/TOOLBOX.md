# Toolbox collection · 6 December 2026

Owner requested Toolbox as one portfolio project containing the studio's digital
instruments. Existing public release authorization applies. Previous stable
checkpoint:3e92f14ddb3e84bf523a1929f932e7334a210e3e.

## Implemented

- Added brands/toolbox.html, using the existing logo, local typography, Obsidian
  colors, header/menu, contact email and footer. The hero presents real interfaces;
  each instrument has its own anchor, description, status and action.
- Added a full-width Toolbox exhibit to the continuation portfolio and project
  directory; instruments/navigation category finds it. Portfolio count/metadata
  now12 (11 retained projects plus one collection, with2 tools inside).
- Level opens its verified HTTPS test build. Caliber is in development, not public;
  its action is an email enquiry, not an invented launch URL. Engineering Lab and
  Visual tools are explicitly planned. No accuracy guarantee is made for Level.
- New styles/obsidian/toolbox.css scopes the collection and new exhibit; no frontend
  dependencies, build changes or new runtime scripts. Existing product routes,
  source/artwork and case-study archives are preserved.
- Real source captures converted to WebP (~161KB total). Provenance/checksums:
  toolbox-assets.json. The Caliber private source is not linked from the website.

## Verification and visual review

scripts/qa-toolbox.mjs, with external Playwright/Chromium158 runtime, checks10
viewports:360,375,393,414,430,768 portrait,1024 landscape,1280,1440,1920. No overflow
or page errors; all interface images decode; primary/instrument-index actions
have44px minimum height. Mobile category→collection→Caliber anchor, menu Escape,
portfolio return and no-JavaScript anchors/content pass. Reduced motion is honored
by shared styles. Screenshots/checks: screenshots/toolbox/.

Actual full-page captures:toolbox-1440.jpg, toolbox-1920.jpg, toolbox-393.jpg,
toolbox-430.jpg. Portfolio exhibit captures:portfolio-toolbox-1440.jpg and
portfolio-toolbox-393.jpg. Visually inspected the desktop collection, mobile
collection and both portfolio exhibits against the existing Obsidian composition.
Corrected rotated-image/caption spacing and the new mobile link's zero-sized
inherited hit box. The original selected five exhibits and hero artwork remain.
Toolbox is an owner-requested extension; there is no approved Toolbox-specific
reference and no claim of pixel-perfect matching or new Lighthouse measurement.

Static preservation/reference verifier passes537 local references/14 pages and
33 unchanged baseline files. Existing QA count expectations intentionally updated
to12. Original11 product source files were not edited for this addition.

## Adding the next instrument

Add an article inside .toolbox-collection with a unique id, actual screenshot,
source-checked description, real availability and verified action. Add its anchor
to .toolbox-index, update the2-instrument label and QA count, record image provenance.
Do not add separate top-level portfolio cards for every collection member by
default; Toolbox remains the parent. Add a separate case route when justified by
actual material. Never turn planned features into current capability claims.

## Remaining / next

Caliber public deployment is unavailable in its current README; replace the enquiry
action with a verified URL when published. Level hardware accuracy remains under
validation in its own project. This site task does not implement either product.
Publish current source, verify both public domains, then owner review.

## Publication · 9 December 2026

Source ae5bb6070cc367ee2f9b40646fa7bf204738c877 is published on main; Vercel and
GitHub Pages both succeeded. Verified live browser navigation on rasveda.dev:
collection → Caliber anchor → portfolio → Toolbox exhibit → collection. HTTP
comparisons for both domains and all retained product routes:toolbox-live-checks.json.
Current task is complete; next step is owner review and future collection additions.
