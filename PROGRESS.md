## Brick&Glow rebrand · 26 December 2026

Owner requested the exact name Brick&Glow across the game and studio portfolio.
Updated the home card, metadata, project page, cross-link from Rooftop Open,
current catalog and readme. The product page uses the same original
ball-and-bricks logo as the PWA. No artwork or portfolio layout changed.
Existing product/game URLs and canonical URLs are unchanged. Updated the
product’s stated gameplay facts to the 0.8.1 release.

## Rooftop Open gameplay guide · 19 December 2026

Expanded brands/rooftop-open.html with the studio’s approach to drawing a
shot, two paths sampled from the game, Classic controls, Arcade tactics,
career rewards and Cup qualification. Prior stable site revision
ae61aa44540d815bb45d3d7e16f5afb0f966cc6d. The game and homepage are unchanged.

Updated the scoped rooftop-open.css, product-page-catalog.json and
scripts/qa-rooftop-open.mjs. Reviewed the guide in two columns on desktop
and a single column on phones. The five original screenshots and both game
links remain in place. See docs/redesign/ROOFTOP-OPEN.md for the model,
checks and capture locations. No assets are missing. Physical devices were
outside the browser checks. Next step is to verify both shot paths and the
two mode sections on the live page.

---

## Rooftop Open · 19 December 2026

Added the studio’s single-player tennis game to the featured grid, the mobile
entertainment filter and the directory. The portfolio now lists 13 projects.
The game launches at https://rally-edge-pied.vercel.app/ from the directory
and brands/rooftop-open.html. Verified the public version and started Watch Demo.
Prior stable site commit 4292165835933c0375a069274ad87721df9eab99.

The product page uses the original emblem without a tile, separate cover art
and five screenshots of the game. See docs/redesign/ROOFTOP-OPEN.md for source
files, capture provenance, visual review, checks and limits. All 13 viewport
checks passed. Next step after publishing is to verify the public portfolio
link, enlarged screenshots and game launch on rasveda.dev.

---

## Artwork restoration · 10 December 2026

The owner rejected the square-logo presentation and requested the previous site
visuals back. Restored original Azimuth/PTT photographs, Toolbox interface preview,
product cinema images and original small page marks from 667590c. Removed the
branding layout overrides and all five square-logo insertions from active pages.
Current product names, routes, contact details and launch URLs are retained.
Only mobile title wrapping accommodates the longer names within the original grid.
The supplied JPEGs remain reference assets; this rollback does not present a new
integrated-logo design. Future marks belong inside pages without a visible square.

Checks:537 local references/14 pages,33 baseline files, exact source image attributes
on all four restored pages,12 responsive page checks at393/430/1440/1920 plus the
existing10-viewport Toolbox checks. No overflow, failed images or JS errors. Actual
captures and reports:docs/redesign/screenshots/restore-artwork/. Visual review
confirmed the photographs, original two-column mobile PTT row, Toolbox UI scene
and removal of the pasted square blocks. The previous technical checks did not
constitute owner design acceptance. Pre-restoration published checkpoint:561896e.
Published restoration:52a665ca13f374f2ca3429dec3f3fbc52fb89a5c.
Vercel and GitHub Pages workflow47 succeeded. All20 public HTTP checks on both
domains match the restored source bytes:home, three product pages, shared styles
and the original photographs/interfaces. Evidence:artwork-restoration-live-checks.json.
Next:owner visual review of the restored site.

---

## Product branding · 10 December 2026

Owner requested the five supplied logos and corresponding names on the Rasveda
website: Rasveda Level, Rasveda Caliber, Rasveda Azimuth, Rasveda Toolbox and
Rasveda PTT. Added five byte-identical owner JPEGs and branding-assets.json.
Updated index.html, brands/{pulse,pulse-azimuth,toolbox}.html, current catalogs,
README and scoped styles/obsidian/branding.css. Original marks, routes and product
launch destinations remain available; actual interface galleries are retained.

Checks: 529 local references/14 pages, 33 baseline files, approved homepage hero,
all five source checksums, JavaScript syntax and diff whitespace pass. Actual
Chromium 158 browser checks: 28 page/viewport combinations (360,393,430,768,1024,
1440,1920), logo-side mobile card navigation, menu Escape, gallery viewing and
no-JS product content. Existing Toolbox QA passes all 10 viewports and its flows.
Captures/reports: docs/redesign/screenshots/branding/. Desktop/mobile captures
were visually reviewed; square logos use contain without cropping. Mobile PTT
now uses a full-width row to accommodate its complete name and mark.

Published source: 4d9da514af6ed266e546053d39d06741678e1609 (PR36).
The owner explicitly approved merging and publishing on 10 December 2026.
Vercel production and GitHub Pages workflow45 both succeeded. All20 live HTTP
checks on rasveda.dev and rasveda-labs-obsidian.vercel.app match the source bytes:
homepage, three changed product pages, branding.css and all five logo JPEGs.
Evidence: docs/redesign/branding-live-checks.json. Previous source:667590c.
Implementation and publication are complete. Next:owner visual review.
Details and name/asset mapping: docs/redesign/BRANDING-2026-12-10.md.

---

## Toolbox publication · 9 December 2026

Published source ae5bb6070cc367ee2f9b40646fa7bf204738c877 on main. Vercel status and
GitHub Pages deployment both succeeded. Live browser verified the primary-domain
collection, Caliber anchor, return to portfolio and reopening via its exhibit.
Production URL: https://rasveda.dev/brands/toolbox.html.
10-viewport local QA and actual1440/1920/393/430 captures are retained in
screenshots/toolbox. HTTP source comparison:toolbox-live-checks.json.
Implementation complete for this request. Next:owner review; add future actual
instruments following TOOLBOX.md. Caliber still has no public deployment in its
current README; its contact action is intentional. No outstanding site-code work
for Toolbox; prior whole-site Lighthouse/material limitations remain documented.

---

## Toolbox · 6 December 2026

Added Toolbox as one portfolio collection, with Level and Caliber inside; retained
all11 existing projects. New route:brands/toolbox.html. New scoped toolbox.css,
2 actual interface WebPs, source manifest, focused browser QA and6 screenshots.
Updated homepage exhibit/directory/count/metadata and existing QA count/intentional
new-route handling. Details and extension instructions:docs/redesign/TOOLBOX.md.
Verified10 widths360–1920, mobile flows/menu/return, no-JS, images and44px actions;
static verifier537 references/14 pages/33 unchanged baseline files. Fixed mobile
hit area and image-caption spacing. No unverified Caliber launch link or Level
accuracy claim. Stable prior commit:3e92f14ddb3e84bf523a1929f932e7334a210e3e.
Next: verify published Toolbox on rasveda.dev and Vercel; owner visual review.

---

## Contact update · 6 December 2026

Owner requested rasvedalabs@gmail.com everywhere contacts appear. Updated visible
addresses and all mailto links on the homepage and all11 product pages, including
Pitch us, Join the Lab and retained Duke & Lume contact content. Subject parameters
are preserved. Updated current contact documentation and existing QA expectations;
historical source archives remain unchanged. Checks: static reference/preservation
verifier, JavaScript syntax and complete active-page email inventory. Previous
stable commit:a26e5ab91292f26736c15245a9e6f601617aae42. Main publication is authorized
by the owner's earlier publication approval and this contact-change request.
Next: verify the deployed contact links on both public domains.

# CURRENT — Published for owner review / Milestone07

4 December 2026 (America/New_York). Owner authorized main publication for review
and requested completion. PR35 merged; published source:
23fd6f5b811be677c823b63b488f1af14c90f165.
Primary URL:https://rasveda.dev/; Vercel:https://rasveda-labs-obsidian.vercel.app/.
GitHub Pages succeeded; Vercel GitHub commit status succeeded. Original backup
4ce9585 remains. Earlier no-publication text below describes historical phases.

## Verified / changed

vercel.json added by a separate source-preparation commit05be278, then merged
with the redesign via PR35. Build outputs home+11 products.507 static references
and syntax checks pass.21 live HTTP checks match exact published source bytes:
all12 HTML routes,4 CSS,3 JS,2 Hero images. Public browser verified homepage,
Azimuth and portfolio return; primary domain also shows Obsidian with11 projects.
Publication/evidence:docs/redesign/RELEASE-07.md and release/live-http-checks.json.
No domain/DNS changes, no deleted projects or invented UI gallery material.

## Remaining quality work / next concrete task

Full Lighthouse targets remain unmeasured:bundled Chrome proxy certificate error;
Google PageSpeed shared quota exhausted. No bypass and no false scores. Repeat
Lighthouse on the public URLs from a normal trusted environment. Six genuine UI
gallery sets/Arithmos mark and public demo remain open as documented in M06/M05.
Owner should review the live site on real phones/Desktop and report differences.
Publication complete; no claim of final pixel-perfect or whole-spec acceptance.

---

# CURRENT — Obsidian Luxury Edition / Milestone06

4 December 2026 (America/New_York). Branch redesign/obsidian-luxury, draft PR35.
Scoped motion/finish complete; whole-site acceptance and missing materials remain.
Previous stable checkpoint:46cf81f7cd26f594f2b64983f57d7dcd6f80d5c2.
Latest verified M06 source commit: 888fe7b71e281d06506bce02c82a09f6229575c4.
Production/main/domain unchanged; no Vercel/Lighthouse/physical-device claim.

## Implemented / files

New polish.css/motion.js linked on home+11 products:finite below-Hero opacity
reveals, fine-pointer hover/arrow response, gallery dialog fade, dynamic reduced-
motion cancellation and robust no-JS/observer/animate fallback. Intersecting cube
alpha masks blend its background/stone edge. Approved Hero rest composition and
original home source styles/scripts remain unchanged. No looping/parallax effects.
Found three genuine Ingredient.help UI captures in its repository; inspected and
added responsive gallery assets/actions, source evidence/manifest/catalog update.
Remaining six genuine UI sets:SŌMA, PULSE, Daybreak, LezzGo2, Quantara, Sianelara;
Arithmos original approved mark/public URL also unavailable. No fabricated filler.
Exact changed files, findings and differences:docs/redesign/MILESTONE-06.md.

## Verified / visual review

Homepage11 viewport pairs; products121 initial+44 final capture checks,4 focused
Ingredient widths after caption polish;16 interaction groups,4 no-JS cases;12
motion cases including live reduced-motion change, fallbacks, hover bounds and
touch-input media query.507 local refs/13 pages,33 unchanged baseline files,
11 exact archived cases, asset hashes, syntax and diff checks pass. HTTP preview
verified real Ingredient gallery. Actual1440/1920/393/430 and product/section shots
saved under screenshots/m06; direct desktop/mobile reference review documented.
No final pixel-perfect claim. Original material/font/factual-copy differences remain.

## Next concrete task

M07 QA & Deployment:isolated Vercel Preview with a working review URL, measured
Lighthouse/accessibility, final links and responsive checks. Follow up genuine
missing material as available; keep owner acceptance gate explicit. Do not merge,
publish production, attach/change domain or run production Pages workflow.

---

# CURRENT — Obsidian Luxury Edition / Milestone05

4 December 2026 (America/New_York). Branch redesign/obsidian-luxury, draft PR35.
Common product-page implementation complete for all eleven routes; specific
missing gallery material and final visual differences remain explicitly documented.
Production/main/domain unchanged. Previous stable checkpoint:
d9a10b62ecaa719f783005045946502183a6b4de.
Latest verified M05 source commit: ada4d2d69ab91c5d4518e46c91e514821ca968b3.

## Implemented / changed files

All11 brands/*.html, shared product.css and product.js:Screen03 cinematic intro,
original available marks, current source-backed summaries/stages/actions, actual
galleries where available, native-dialog image viewer, compact menu, real return
links. All prior narratives retained with historical context and exact source
archives; old anchors and destinations preserved. Added two genuine Azimuth
renderer images and original website favicon, manifests/provenance/catalog,
QA script, screenshots/m05 and MILESTONE-05.md. Homepage/M04 source unchanged.

## Verification / findings / differences

121 page/viewport checks across11 routes x11 sizes pass; final44 pass follows
caption-overlap fix.15 interaction groups and4 no-JS routes pass.470 local refs,
13 primary pages,33 unchanged baseline files and11 exact case archives verified.
Actual393/430 for all11,1440/1920 for3 lead products. Azimuth directly compared
with reference Screen03; selected other pages visually reviewed. Code/source
presence is not independent acceptance of the underlying products.
Breaker counts corrected; Daybreak voice confirmed in code despite old README;
Quantara development branch inspected; Arithmos PWA/native distinction retained.
Source details, files/checks/fixes and remaining differences:MILESTONE-05.md.
Missing7 verified product UI gallery sets; Arithmos approved logo/public URL.
No invented screenshots/demo/marks, no final pixel-perfect/Lighthouse claim.

## Next concrete task

M06 Motion & Polish:direct visual reference refinement, material edge blending,
subtle motion/hover and reduced-motion checks; follow up genuine gallery material
without inventing it. Preserve homepage approval and current factual content.
M07 Vercel Preview/real performance measurements/owner approval remain.

---

# Current progress — Milestone04

4 December 2026 (America/New_York). Branch redesign/obsidian-luxury, draft PR35.
Mobile homepage compositions implemented and verified. Product Screen03/common
shell remains explicitly M05. Production/main/domain unchanged.
Previous stable checkpoint:335c477afba6dfb22bd78e8887a42d7c932031c7.
Latest verified M04 source commit: 7181e6a8ce1e8fe1b26951f86bc7cb849ac97eab.

## Implemented / files / verification

Six independent category scenes/12 WebPs and real filters, compact11-project
mobile exhibitions, chapter navigation, R/glass-cube craft rows, mountain closing,
real email actions and compact accessible footer. All original content/links remain;
old company copy retained in disclosures and archived. Exact files, tests, remaining
visual differences and missing materials:docs/redesign/MILESTONE-04.md.
Approved desktop Hero and nine original case files remain unchanged. Static276
references/13 pages pass. Chromium/Playwright matrix passes11 sizes including360,
375,393,414,430 and tablet/Desktop. No overflow, errors or broken local assets.
Six filters/reset, menu keyboard, About anchor, reduced-motion/no-JS, two existing
new product routes pass. Actual1440/1920/393/430 and section captures saved in
screenshots/m04, with manifests. Reviewed actual393/430 screenshots against reference;
corrected category overflow, long name clipping and concatenated labels.
No final pixel-perfect/Lighthouse/Vercel/physical-device claim.

## Next concrete task

M05 Product Pages: reproduce reference Screen03 with original product marks,
verified real interface galleries, common luxury shell for all11 products;
verify old case feature/status drift against source. Keep current desktop Hero
and M04 mobile compositions. M06 visual refinement, M07 preview/performance remain.

---

# Current progress — Milestone03

4 December2026 (America/New_York). Branch redesign/obsidian-luxury; draft PR35.
Owner approved M02 Hero screenshot. M03 desktop portfolio and scoped QA complete;
M04 full mobile and M05 common product-page work remain. Production unchanged.
Previous stable checkpoint:98b4c11aa22a7af589c4b4642fdde3577705734b.
Latest verified M03 source commit: 9802bcf2392c27cf0f9b47673a8b0175d39bb6f8.

## Implemented / files

index.html now contains11 individual photographic project exhibitions in the
reference hierarchy; philosophy moved below portfolio without losing its content.
Approved hero/header source/styles preserved except factual count11. All original
URLs retained in footer directory,9 original cases unchanged. Added two real
Azimuth/Arithmos routes with current facts and real interface material.

Ten generated scenes/30 responsive WebPs and original Duke&Lume artwork; genuine
Arithmos synthetic-demo screenshot and original Azimuth Android-renderer image.
New portfolio/product styles, catalog/provenance/asset/screenshot manifests,
original portfolio archive, M03 report, updated audit/plan/review and README.
Updated QA checks approved Hero, all11 images and new routes across11 sizes.

## Verification

239 local references in13 HTML files pass;42 baseline files unchanged; all9 case
sources, original marks/favicon/CNAME/workflow preserved. Approved home.css and
main.js are identical to M02. Hero markup allows only the factual9→11 counter.
11 viewport/height pairs pass: no overflow, failed asset/font/page checks. All11
exhibit images decode. Keyboard/menu/focus/Escape, real anchors, reduced motion,
no-JS fallback and both new route returns pass. HTTP preview also checked.
Actual screenshots at1440/1920/393/430 plus full selected-work1024/1440/1920.
JPEG/compositor tolerance is documented; Hero is not falsely claimed encoded-byte
identical. Syntax and git diff --check pass. No Lighthouse/physical-phone claim.

## Findings / remaining differences

Arithmos PWA beta0.6.0 is separate from the early native Flutter foundation;
actual unchanged PWA source rendered in synthetic demo, no personal data.
No verified public PWA URL, so no fabricated Demo action. Azimuth still has no
route recording/return navigation claimed. Old case feature/count drift remains
for M05; old Breaker five-stage count is not repeated in new homepage copy.
Generated material/microgeometry differs from references. Software stage/category
labels are factual additions. Full mobile six-screen layout remains M04.

## Next concrete task

M04 Mobile Experience: categories/art, compact featured grid, How We Build rows,
R/glass-cube scene and mountain closing/footer, all real links. Preserve approved
Desktop Hero and existing11 project routes. Use external QA runtime and write
new m04 captures; keep m01/m02/m03 evidence. Update HANDOFF and PR35.

---

# Historical M02 progress (retained)

# Current progress — Milestone02

4 December2026 (America/New_York). Branch redesign/obsidian-luxury; draft PR35.
M02 header/hero implementation and scoped QA complete; final owner acceptance
and whole-site reconstruction remain pending. Production/main/domain unchanged.
Previous stable checkpoint: f808f8994a15c5f7737d3e7b86fcc1c9e089cbbf.
Latest verified M02 source commit: fe9fdb1e78ab167d19336fb3f421e2c4e29b4943.

## Implemented / changed files

Real index.html header and hero; styles/obsidian/home.css; self-hosted Baskervville
and Libre Caslon italic faces/licenses; refined menu/focus handling in main.js;
scripts/qa-obsidian.mjs; updated preservation validator; new MILESTONE-02 report,
visual review/spec/plan/font notes; genuine M01/M02 captures and measurements.
The entire original post-hero HTML and every existing case-study file are intact.
All original marks, favicon, CNAME and workflow remain byte-identical.

## Checks

M01 capture blocker resolved; actual1440/1920/393/430 screenshots now saved.
M02 Playwright:11 viewport/height pairs, zero overflow, failed local requests,
font errors, eager broken images or JS page errors. Menu/Tab/Shift+Tab/Escape,
skip link, portfolio/hero navigation, reduced motion and no-JS fallback pass.
Static audit:43 baseline files preserved;176 local references/11 HTML files pass;
complete inherited post-hero HTML, original IDs and non-font links preserved.
Node syntax/whitespace checks pass. Managed HTTP preview also reviewed separately.
Screenshots use actual local static rendering, not Vercel; no Lighthouse score.

## Remaining differences / missing material

Generated sculpture geometry/engraving/veining and light intensity differ from
the exact raster. Typography is a visual approximation, not an identified font.
Portfolio image system, product/category materials, full mobile screens and new
product routes remain for M03–M05. Existing9 projects retained; not yet11.
Case copy freshness flags from CONTENT-AUDIT still apply. No production approval.

## Next concrete task

M03 Desktop Portfolio: create dedicated imagery and asymmetric selected-work grid,
preserve all nine legacy entries, add Azimuth/Arithmos with verified development
labels and real destinations, then re-capture the required widths. Use the now-
working separate QA runtime; reproduction is in MILESTONE-02.md. Update HANDOFF.

---

# Historical M01 progress (retained)

# Rasveda Labs — Obsidian Luxury Edition progress

## Milestone01 ·3 December2026

State: foundation implemented; exact-size screenshot QA gate pending.
Branch: redesign/obsidian-luxury. Baseline stable commit:
4ce958504fc22848e94624a4c9419fb5f9ad2997.
Remote recovery branch: backup/pre-obsidian-2026-12-03.
Latest verified foundation source commit: 57b3dcda7db18bb18469473420fa0d2861598f32.
Subsequent checkpoint commits may record documentation only.

### Implemented

Repository/hosting audit; byte-preservation manifest; all3 reference JPEGs saved
with checksums; initial namespaced tokens;4 self-hosted WOFF2 faces/licenses;
4 separate photographic decorative candidates with12 responsive WebPs; image
provenance/prompts; portfolio/content/URL/asset inventories; implementation plan;
noindex, isolated real HTML/CSS foundation specimen; static validation command.
Original homepage and9 case studies, logos, favicon, domain/workflow untouched.
Historical HANDOFF preserved after current instructions. No new frontend dependency.

### Changed files

Added AGENTS.md, PROGRESS.md; prepended HANDOFF.md. Added docs/redesign/*,
redesign/foundation.html, styles/obsidian/{tokens,foundation}.css,
public/fonts/obsidian/*, public/images/obsidian/* and
scripts/verify-obsidian-foundation.py. Local dist/.openai QA helpers are ignored
and not publication source. Asset candidates are not final design approval.

### Verification

Static audit:45 inherited files unchanged;11 HTML pages;163 local references;
zero missing references. JavaScript syntax and whitespace checks pass.
Live Chromium10 iframe widths360–1920: no horizontal overflow, eager art loaded,
font set loaded. Explore navigates to existing portfolio. Native screenshot saved.
See VISUAL-REVIEW.md for direct reference comparison, corrections and limitations.

### Issues / missing material

Required1440/1920/393/430 exact-size captures unavailable (browser protocol timeout;
local Chromium missing; official renderer download403). Native screenshot only:
1348×926. No exact-size capture claim. Product/category artwork and real product
screenshot retrieval scheduled with M03/M04/M05; no placeholders used as final art.
Azimuth reverse navigation/route recording unimplemented; Arithmos financial
modules absent per current README. Daybreak/Quantara case claims need source
inspection before rewriting. LezzGo2 URL returned503; other inspected links200.
Fonts, sculpture angles/material details and image-edge blending need final tuning.

### Next concrete task

Restore exact-size capture capability and complete the four required foundation
screenshots; then M02 header/desktop hero. Do not merge to main, change rasveda.dev,
or deploy production. M07 will create Vercel Preview and measure Lighthouse.
