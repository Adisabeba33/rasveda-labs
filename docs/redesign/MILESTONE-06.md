# Milestone 06 — Motion and visual finish

4 December 2026 (America/New_York). Branch redesign/obsidian-luxury, draft PR35.
Previous stable checkpoint:46cf81f7cd26f594f2b64983f57d7dcd6f80d5c2.
Production/main/domain remain unchanged. Static HTML/CSS/JS stack retained.

## Implemented

New isolated styles/obsidian/polish.css and scripts/motion.js are linked from the
homepage and all11 product routes. Below-Hero sections reveal once with a finite
360ms opacity-only animation and a capped70ms stagger. No size, position, layout,
rotation or ambient lighting animation. No Hero entrance/parallax was added.
Fine-pointer hover adds a restrained category-photo zoom and3px arrow response;
clickable target dimensions stay fixed. Gallery frames and action borders respond
smoothly. The native image dialog fades in once for180ms.

Content starts visible in source CSS. No hidden/pending enhancement class is used;
without JS, IntersectionObserver or Element.animate it remains available. Reduced
motion disables the new hover/dialog/reveal effects. Changing the system preference
while the page is open cancels active reveals; the existing homepage reveal
transitions are suppressed as well. Hidden-tab/pagehide effects are cancelled.
The observer disconnects and unobserves played targets; no frame-by-frame scroll
listener, recurring timer, looping effect or new dependency was introduced.

The cube photograph now has intersecting horizontal/vertical alpha edge masks so
its black background/stone base blend into the site instead of a visible rectangle.
Original image pixels/marks are unchanged. Main approved desktop Hero markup and
home.css/main.js remain unchanged; new Hero hover response does not change its
resting composition. Other typography/layout/factual content remains M04/M05.

## Genuine gallery material follow-up

Searched all seven previously missing product repository trees for screenshot,
capture and visual-review filenames. Exact tree/source blob IDs and scope limits
are in m06-gallery-evidence.json. This is a bounded source-file search, not a claim
that no other screenshots exist or that live capture is impossible.

Ingredient.help contains original screenshot material under docs/play-store/graphics.
Read its provenance README and visually inspected Home, Scanner and Ingredient
reference captures. Added these three real UI images to its existing product page,
with responsive540/1080 WebPs, real Screenshots action and native-dialog gallery.
Only proportional resize/WebP quality90 conversion; no UI synthesis or retouch.
Short visitor-facing captions say interface preview; detailed provenance stays in
the docs. These assets do not establish a published Play Store release; no store
button or release claim was added. m06-asset-manifest.json records hashes/dimensions.

PULSE's screens-v1 is explicitly a mockup in its README and chassis-fullscreen is
a UI part. Neither was substituted for a genuine complete screenshot. Remaining
six verified gallery sets:SŌMA, PULSE, Daybreak, LezzGo2, Quantara, Sianelara.
Arithmos approved mark/public PWA URL remain unverified. No fabricated filler.

## Validation

- Homepage:11 viewport/height pairs, including1440/1920/393/430, no overflow,
  font/local-image/page errors; six filters/reset, menu keyboard/focus/Escape,
  About disclosure/skip link, reduced-motion token, no-JS and product returns pass.
- Product routes:121 page/viewport checks,16 interaction groups and4 representative
  no-JS cases pass. Final44-page capture pass uses settled animations. After
  shortening only Ingredient captions,4 focused widths and its gallery/menu/return
  checks plus the no-JS cases passed again. All11 product routes remain.
-12 targeted motion cases:393/1440 normal/reduced; opacity-only finite reveals;
  no Hero animation; live preference change cancels effects; fully visible reduced
  content; no JS/observer/animate fallbacks; Ingredient gallery navigation/Escape/
  focus restore in both modes; fixed hover bounds and reduced hover suppression;
  touch-input emulation disables desktop-only photo zoom.
-507 local references in13 primary HTML pages;33 preserved baseline files;11 exact
  pre-M05 case archives and original IDs/destinations remain. Asset hashes, JS
  syntax and git diff --check pass. No implementation test of underlying products
  or physical-phone validation is implied.

An initial legacy home QA helper attempted to scroll hidden images inside the new
case disclosure; its image selector was corrected to actual visible gallery/Hero
assets. Final completed report is screenshots/m06/checks.json. Screenshot helpers
now await finite animations instead of recording a transient fade. A hover test
was corrected to exercise the actual link hover target. Current final reports
record all passing checks; previous failed/interrupted runs are not passed gates.

Managed HTTP preview verified homepage → Ingredient.help → genuine Scanner image
viewer → close and restored focus. Final caption wording was checked by the focused
local-browser pass. No Vercel Preview or Lighthouse scores are claimed here.

## Visual comparison / remaining differences

Directly compared actual selected-1024 with desktop-reference.jpeg and actual cube
and Ingredient393 images with mobile-reference.jpeg. Inspected final393 and430
compositions. The approved desktop hierarchy/resting Hero remain intact, with tight
existing JPEG/compositor regression tolerance. The cube now fades into black at its
edges without changing its bounds, gold mark, glass or stone geometry. Actual new
Ingredient UI gallery preserves the product's light theme inside the dark shell.

Required actual home captures1440/1920/393/430, section crops and product captures
are saved under screenshots/m06; m06-screenshot-manifest.json records their hashes.
They are screenshots of running local source, not generated screen mockups.

Remaining reference differences from M03–M05 still apply:material microgeometry,
serif glyphs/weight, factual stage text, eleven rather than nine projects, true
Arithmos/Android UI rather than fictional reference screens. No final pixel-perfect
acceptance. Six UI gallery sets, Arithmos mark/demo URL, physical-device acceptance,
whole-site accessibility/performance and owner approval remain open.

Next:M07 isolated Vercel Preview, measured Lighthouse/accessibility/links/full
responsive QA and owner review. Preserve the existing production/domain; do not
merge or promote before final owner approval. Keep missing material visible in the
handoff and do not invent it to satisfy a release checklist.
