# Rooftop Open · 19 December 2026

The owner requested a live portfolio entry on rasveda.dev. The previous stable
site revision is 4292165835933c0375a069274ad87721df9eab99.

## Portfolio and assets

- index.html adds a wide exhibit between two complete desktop rows. On phones,
  the two games appear together. The existing exhibits, original artwork and
  anchors remain in place. The page count, directory, metadata, README and
  product catalogs include Rooftop Open.
- brands/rooftop-open.html uses the shared product styles, menu, viewer, motion
  settings and return routes. styles/obsidian/rooftop-open.css handles the
  new exhibit, portrait images and mobile viewer controls.
- The public destination https://rally-edge-pied.vercel.app/ showed Rooftop Open
  0.45.0 and ran Watch Demo. Checked the controls, scoring, venues, Academy,
  progression and adaptive rivals against that release's game code.
- Built 0.45.0 with the game's Node build script, build ID 5185fd959a109c73.
  Rendered in WebGL at 430 × 932 CSS pixels and 2× pixel density. The browser
  used a local player and court preference, normal match controls and the demo.
  Scarlet Canyon shows a Classic serve. Marina Blue shows a curved serving
  gesture in Arcade. Aurora Fjord shows the Classic positioning guide.
  Ocean Dome shows Arcade timing. Saturn Orbit shows the built-in demo.
  Each full frame was encoded as WebP, with a separate half-width thumbnail.
- The three court-* banners and social image are derivatives of a generated
  tennis still life. They are separate from the gameplay gallery. The transparent
  mark uses the original game's SVG paths without the app tile background.
  The file sizes and checksums are in rooftop-open-assets.json.
- No store links, multiplayer promise or unverified game features. No changes
  to the game, deployment configuration, DNS, or third-party scripts.

## Verification and visual review

Served the same static file selection as vercel.json. Run scripts/qa-rooftop-open.mjs
with Playwright Core in OBSIDIAN_QA_RUNTIME, a suitable CHROMIUM_PATH and the
site served on port 8765. ROOFTOP_QA_URL can select a different site root.

The focused HTTP checks passed at 13 widths from 320 to 1920 with Chromium 143,
including the six filters, full mobile tile, image decoding, keyboard and touch
navigation, Escape, launch link destinations, scoring details and return.
Content and native image links remain available without JavaScript. Actual
captures and report are under screenshots/rooftop-open/. The static verifier
checked 578 references on 15 pages and 33 preserved baseline files. GitHub
provided historical sources at the exact revisions used by the verifier.
Product page regression checks passed across 48 page and viewport combinations,
18 interaction groups and 5 no-JS routes. Toolbox passed at 10 widths. Motion
checks passed all 12 cases. Syntax and whitespace checks passed.

Reviewed both exhibits and pages at 393, 430, 1440 and 1920. The desktop gallery
fits the five uncropped portrait images in one row. On a phone it scrolls, with
controls below the enlarged frame. At tablet width the racket initially crossed
the description. A narrower image and a wider fade now keep the text readable.
Adjusted the narrow mobile title and gave the header link a 44px minimum.
The cover is new artwork in the existing style. Physical-device acceptance and
Lighthouse scores were outside this check.
