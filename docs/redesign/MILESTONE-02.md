# Milestone 02 — Header and cinematic hero

4 December 2026 (America/New_York). Implemented on redesign/obsidian-luxury.
Public production, main, rasveda.dev and the Pages workflow are unchanged.

## Result

The real homepage now renders the approved desktop header/hero composition:
original Rasveda glyph, divider and wordmark; Portfolio / Lab / About / Contact;
two-line live HTML title; champagne italic imagination; thin rule; description;
outlined Explore Our Work control; independent photographic orbital sculpture.
The artwork uses responsive WebPs, priority loading and alpha masks to blend
edges into the obsidian background. No website screenshot, CSS-ring substitute,
new logo, fake reel or placeholder interface is used.

The desktop layout follows normalized source coordinates up to1920px. A usable
mobile header, menu, sphere, four-line title and factual9-project statistics
prevent a regression while the full six-screen mobile composition awaits M04.
The original post-hero HTML, including every project/route/footer/link, remains
exactly identical to the recovery commit. Later sections receive the shared dark
palette/type, but their layout is not presented as redesigned portfolio work.

## Typography refinement

Compared Cormorant Garamond, Baskervville, Libre Caslon Text and Playfair Display
using real browser-rendered samples. Cormorant was too narrow in the desktop
title and wordmark. The home now uses Baskervville400 roman/italic, Libre Caslon
Text400 italic for the wider accent, and Inter400/500 for text/navigation. Fonts
are local subset WOFF2 with their original SIL OFL licenses. M01's isolated
specimen retains Cormorant so its historical comparison stays reproducible.
This is an optical match, not a claim to have identified the original fonts.

## Navigation and accessibility

Real anchors retain all previous section IDs. Mobile menu supports keyboard
cycling, Escape/return focus and closing after an in-page selection. During QA,
animating visibility delayed the initial focus move after Skip to content; only
opacity now transitions, so visibility/focus update immediately. Background
scroll is locked only while the mobile menu is open. Closing the menu or changing
the viewport restores normal scrolling. No-JavaScript links and content stay
visible. Focus rings and reduced motion are preserved. No exhaustive WCAG or
physical-device certification is claimed.

## Verification

- Static audit:43 inherited files byte-identical; only index.html, scripts/main.js
  and HANDOFF.md are intentional baseline edits. The complete original post-hero
  HTML, all original IDs and non-font references are independently checked.
-176 local references across11 HTML files resolve; zero errors.
- `node --check scripts/main.js`, `node --check scripts/qa-obsidian.mjs` and
  `git diff --check` pass.
- Playwright1.65.2 / Chromium158.0.8127.0:11 viewport/height pairs; no horizontal
  overflow, failed local requests, eager broken images, font errors or page errors.
- Keyboard skip link, mobile menu opening/focus cycle/Escape, portfolio navigation,
  hero action, reduced-motion token and JavaScript-disabled mobile fallback pass.
- Independent managed HTTP preview checked in the cloud browser: title/hero,
  loaded font set and image, no document overflow, and Explore reaches /#brands.

| Required view | Actual image |
| --- | --- |
| Desktop1440×960 | screenshots/m02/home-1440.jpg |
| Desktop1920×1080 | screenshots/m02/home-1920.jpg |
| Mobile393×852 | screenshots/m02/home-393.jpg |
| Mobile430×932 | screenshots/m02/home-430.jpg |

Additional unscaled hero-only captures1024/1440/1920 support comparison against
the original1024px desktop. `screenshots/m02/checks.json` stores all actual metrics,
font-face states, local request checks and interaction results. Screenshots are
rendered directly from the static source via file://; separate HTTP smoke testing
is recorded above. These are neither Vercel Preview captures nor Lighthouse runs.

## Reproducing screenshots

No frontend dependency or build system is added. Install browser QA tooling in
an external directory, then set OBSIDIAN_QA_RUNTIME to that directory. Example:

```sh
npm install --prefix /workspace/scratch/obsidian-qa --no-save --no-package-lock playwright-core@1.65.2 @sparticuz/chromium@158.0.0
OBSIDIAN_QA_RUNTIME=/workspace/scratch/obsidian-qa node scripts/qa-obsidian.mjs --foundation
OBSIDIAN_QA_RUNTIME=/workspace/scratch/obsidian-qa node scripts/qa-obsidian.mjs
python3 scripts/verify-obsidian-foundation.py
```

The serverless Chromium package supplies a separate executable; the earlier
missing system Chromium/CDN403 no longer blocks captures. Do not alter the host
browser, its credentials or network settings. The script uses fixed viewports at
DPR1 and writes genuine JPEG screenshots. It checks only required font faces for
readiness; unused specimen faces may correctly stay unloaded.

## Remaining differences / next task

The ring engravings, sphere veining and pedestal are generated candidates, not
pixel-identical copies. Title letterforms/weight and gold/light intensity still
differ in fine detail. Mobile subnavigation, category/featured/product sections,
How We Build and closing landscape are M04/M05 work. No final design acceptance
or Lighthouse score is claimed. M03 must next build the asymmetrical portfolio
with dedicated artwork and all nine original projects plus the two requested
additions. Read CONTENT-AUDIT before describing their development stages.
