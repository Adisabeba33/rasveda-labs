# Milestone 04 — Mobile Experience

4 December 2026 (America/New_York). Branch `redesign/obsidian-luxury`, draft PR35.
Previous stable checkpoint:335c477afba6dfb22bd78e8887a42d7c932031c7.

## Implemented

The approved desktop header/Hero source, home.css and main.js remain unchanged.
An isolated mobile.css overrides only mobile Hero spacing to make room for the
reference chapter navigation. Eleven real projects remain. At mobile widths,
Breaker is the wide opening exhibition; Arithmos/PULSE, SŌMA/Ingredient.help and
Daybreak/LezzGo2 follow in compact pairs. Azimuth and remaining projects continue
below. Desktop selected-work geometry stays unchanged.

Six separate photographic category assets are consumed by real HTML links and
thin inline SVG icons. With JS, links filter the eleven original project articles
and expose an announced count/reset. Without JS they reach the full portfolio.
No cloned project catalog or whole-page image is used. All imagery is responsive,
with explicit dimensions and deferred below-the-fold loading.

How We Build uses the existing R/glass sculpture, four compact divided rows and
custom thin gold icons. What's Next uses the existing mountain photograph with
an alpha fade, live heading/copy and email actions with distinct subjects.
Original company copy is retained in an accessible disclosure; legacy About
fragments open its ancestors. All old project/external destinations remain. A
mobile footer disclosure keeps the full project directory accessible. No social
handles, legal entities, reel or demo URLs were invented.

## Files

index.html; styles/obsidian/mobile.css; scripts/portfolio-filter.js;
scripts/qa-obsidian.mjs; scripts/verify-obsidian-foundation.py;
public/images/obsidian/categories/*; category-asset-manifest.json;
CATEGORY-IMAGE-PROMPTS.md; archive/company-before-m04.html; screenshots/m04/*;
m04-screenshot-manifest.json; progress/handoff/plan/visual review/README updates.

## Verified

Chromium158.0.8127.0 / Playwright-core1.65.2, separate external runtime.
11 viewport/height pairs:1024x900,1280x900,1440x960,1920x1080,768x1024,
1024x768,360x800,375x812,393x852,414x896,430x932. No document overflow,
local asset/font failures or page errors. Visible decorative/category images
and all eleven exhibition images decoded. Menu focus cycling, Escape, skip link,
Hero navigation, all six filters/reset, About disclosure anchor, email hrefs,
reduced motion and no-JS fallback passed. Both new product routes still load and
return. Static verification:276 local references across13 HTML pages,42 original
files preserved, nine original case studies byte-identical, artwork hashes valid.

Actual viewport captures:home1440/1920/393/430. Additional cropped full-section
captures for Our Work, Featured, Craft, Next at393/430. Desktop selected-work
captures and Hero regression crops retained. Hero comparison uses documented
JPEG/compositor tolerance, not an encoded-byte or pixel-perfect claim.

Independent managed HTTP preview opened successfully; original About anchor
expands retained company text; Contact navigation reaches live email actions.
The HTTP pass preceded the final caption/footer refinement; final browser matrix
covers the final files and refreshed static dist. No production deployment.

## Visual comparison / corrections

Compared actual393/430 captures directly with mobile-reference.jpeg six-panel
composition: category hierarchy, compact featured hierarchy, cube position,
number/icon/text rows, mountain fade and title proportions. Corrected category
aspect-ratio auto-width overflow (7px at360), Ingredient.help long title and
concatenated desktop category linebreaks in mobile. Dedicated short mobile labels
now avoid both the clipping and false feature claims.

Remaining differences: newly generated subjects/materials are close reconstructions,
not identical reference pixels. Font glyphs/weight, photograph angles and cube
size differ. The continuous web page does not repeat a header between each collage
panel. There are11 projects instead of the sample9; additional exhibitions extend
the Featured section. Arithmos uses its real PWA interface instead of a fictional
financial chart. Existing contact email is preserved pending owner-supplied
replacement; no verified company social profiles/legal pages were in baseline.

Screen03 common product-page reconstruction is explicitly the next M05 scope:
existing Azimuth/Arithmos pages are functional and responsive, but their complete
reference gallery/shell and the nine legacy cases have not been restyled here.
Do not call all six screenshot compositions or the whole redesign finished.

No Vercel Preview/Lighthouse/physical-device measurements in this milestone.
Those remain M07. Production main/domain/GitHub Pages unchanged.
