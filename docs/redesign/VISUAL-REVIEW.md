# Visual review — Milestone 01

Date:3 December2026 (America/New_York). Scope: live foundation specimen, not final
homepage/portfolio/product reconstruction. Final visual acceptance: **not met**.

## Evidence

`redesign/foundation.html` was served by the managed static preview and opened in
live Chromium. `screenshots/foundation-browser.jpg` is an unmodified actual browser
capture,1348×926 pixels. It shows HTML typography/controls and independent artwork.
It is deliberately NOT labeled1440 or1920. Original assets and HTML were inspected
against saved desktop/mobile references during this session.

`browser-checks.json` contains actual iframe-viewport DOM measurements. The
frame dimensions below include a15px Chromium scrollbar; document clientWidth
is correspondingly smaller. No CSS overflow-x hiding is used in the specimen.
This tests width-dependent layout; it does not emulate touch hardware or WebKit.

| Requested frame | Layout overflow | Eager images | Font status | Exact-size image capture |
| --- | --- | --- | --- | --- |
|1920×1080 | None | Loaded | Loaded | Unavailable |
|1440×960 | None | Loaded | Loaded | Unavailable |
|1280×900 | None | Loaded | Loaded | Not captured |
|1024×768 | None | Loaded | Loaded | Not captured |
|768×1024 | None | Loaded | Loaded | Not captured |
|430×932 | None | Loaded | Loaded | Unavailable |
|414×896 | None | Loaded | Loaded | Not captured |
|393×852 | None | Loaded | Loaded | Unavailable |
|375×812 | None | Loaded | Loaded | Not captured |
|360×800 | None | Loaded | Loaded | Not captured |

Four required exact-size captures remain an OPEN gate. Full-page and clipped
browser screenshot calls fail with Page.captureScreenshot protocol timeout.
Native browser capture works, but retains the host viewport and cannot be passed
off as one of the four requested dimensions. Installed Playwright can import, but
/usr/bin/chromium points to a missing binary; an official headless-shell download
failed with HTTP403. No screenshot was fabricated, scaled to pretend to be a
larger viewport, or replaced by generated imagery. Retry in a capture-capable
environment before asserting the full visual QA gate.

## Comparison and correction log

| Area | Observation against approved reference | Action / remaining difference |
| --- | --- | --- |
| Serif | Initial specimen desktop title wrapped into four short lines | Removed13ch width restriction; subsequent live review shows the intended two-line desktop specimen |
| Palette | Obsidian/ivory/gold hierarchy matches the requested direction | Tokens remain initial; final scene-level color calibration pending |
| Main identity | Existing glyph has distinctive droplet; mockup uses a different generic R in places | Original glyph file used unchanged; generated cube is only a decorative candidate |
| Desktop sculpture | Photographic rings, veined stone and controlled light reproduced as a separate image | Ring engraving/geometry and base differ; visible rectangular boundary remains in specimen; fix blending in M02 |
| Mobile sphere | Separate rim-lit stone asset matches subject/light direction | Specimen shows it below text to inspect material; final behind-text screen01 composition is M04 |
| Glass cube | Transparent cube/plinth/gold glyph prepared | Refracted glyph proportions and droplet need final visual acceptance; no official logo replacement |
| Mountain | Sunrise, snow ridge and dark layers prepared | Exact peak shape and crop differ; final background fade pending M04 |
| Portfolio and six mobile screens | Not implemented in foundation specimen | M03–M05, not claimed complete or pixel-perfect |

## Functional and preservation checks

- `python3 scripts/verify-obsidian-foundation.py`:45 inherited files unchanged,
  11 HTML pages scanned,163 local references resolve, zero errors.
- Existing HANDOFF history retained below the new entry; it is the only original
  file intentionally modified. Baseline hash audit excludes that documented edit.
- `node --check scripts/main.js` and `git diff --check`:pass.
- Live Explore Our Work click navigated to existing `/index.html#brands`.
- No eager broken image or horizontal layout overflow in the ten measured frames.
- Keyboard focus/reduced-motion CSS reviewed; no exhaustive accessibility audit or
  physical-device claim. No Lighthouse score measured.
- External link probes: all inspected URLs returned200 except lezzgo2.com, which
  returned503 in this environment. Preserve that URL and flag for follow-up;
  do not infer permanent failure or remove the project.

## Status

Foundation source/material preparation implemented. Browser layout review passed
within its stated scope. Required exact-size screenshot deliverables remain
blocked; full M01 visual QA and final owner acceptance remain pending. Re-run
capture first, then continue with M02. Vercel Preview/full-site Lighthouse belong
to M07; no production deployment occurred.
