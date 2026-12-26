# CURRENT — Brick&Glow

## Brick&Glow rebrand · 26 December 2026

Owner requested the exact name Brick&Glow across the game and studio portfolio.
Updated the home card, metadata, project page, cross-link from Rooftop Open,
current catalog and readme. The product page uses the same original
ball-and-bricks logo as the PWA. No artwork or portfolio layout changed.
Existing product/game URLs and canonical URLs are unchanged. Updated the
product’s stated gameplay facts to the 0.8.1 release.

# CURRENT — Rooftop Open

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

# CURRENT — Original artwork restored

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

# CURRENT — Rasveda product branding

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

# CURRENT — Toolbox published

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

# CURRENT — Toolbox collection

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

# CURRENT — Contact email update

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

---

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

# CURRENT — Obsidian Luxury Edition / Milestone04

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

# CURRENT — Obsidian Luxury Edition / Milestone03

Updated4 December2026 (America/New_York). Read this section, PROGRESS.md and
MILESTONE-03.md. Owner approved M02 Hero screenshot; keep it unchanged. One
primary milestone per session. Branch redesign/obsidian-luxury, draft PR35.
Previous stable checkpoint98b4c11aa22a7af589c4b4642fdde3577705734b.
Latest verified M03 source commit: 9802bcf2392c27cf0f9b47673a8b0175d39bb6f8.
Recovery backup/pre-obsidian-2026-12-03 still points to original4ce9585.
No production deployment/main merge/domain change before final owner approval.

## Current implementation

Header/Hero remains M02 with only a factual9→11 project count. The portfolio now
follows Hero, before the preserved philosophy section. Five selected projects use
the exact requested hierarchy: Azimuth wide; Breaker/Arithmos; SŌMA/PULSE. Six more
individual image-led exhibitions keep Ingredients, Daybreak, LezzGo2, Quantara,
Sianelara, Duke&Lume. Original9 case files/styles/marks stay byte-identical. All old
IDs survive; games now belongs to the Breaker article. All legacy external URLs
stay in the compact footer directory; new Azimuth/Arithmos links are added.

New styles/obsidian/portfolio.css and product.css are isolated from approved home
styles. M03 desktop heading was optically tuned. Tablet overflow caused by min-
height/aspect-ratio inflating auto item width was fixed with explicit100% width.
Mobile is currently a legible one-column fallback; do NOT call it finished M04.

Ten product scenes were generated separately and optimized to30 responsive WebPs.
Duke&Lume uses an original painting, no generated replacement. Source/reference/
role/hash inventory: product-asset-manifest.json, PRODUCT-IMAGE-PROMPTS.md. Official
assets were not recolored/replaced. Compass/radio/phone imagery is software
visualization, not hardware manufacturing or a real screenshot claim.

## New routes and source discovery

brands/pulse-azimuth.html and brands/arithmos.html are functioning product pages,
not dead links. Current features/status, actual interface images, meaningful
available actions and return links are present. Their common/full M05 shell and
larger galleries are future work. No fake store, demo, reel or social links.

Arithmos root README describes NATIVE foundation, while preview/README.md and
preview/dist implement personal PWA beta0.6.0. Both tracks are now distinguished.
Unchanged PWA modules were fetched via GitHub and rendered in a locally routed
Playwright fixture; entered only its synthetic memory-only demo, not a real vault.
Actual screenshot: public/images/obsidian/products/arithmos-real-demo.png. Its
illustrative phone scene uses that image as input and is captioned as a mockup.
Source blob SHAs and demo text: m03-source-evidence.json/arithmos-demo-evidence.json.
The scratch arithmos-capture.mjs helper and downloaded modules are in qa-runtime;
no private source modules or real financial data were copied into public site.
No public PWA URL verified; the project page offers actual interface/contact only.

Azimuth real image was copied from its distribution-site compass-preview-0.6.3.
Caption says Android renderer / Design demo / simulated bearing. Route recording
and return guidance are not shipped claims. All11 project READMEs were freshly
read, but legacy case content is preserved for M05 audit. In particular, Breaker
old case mentions five stages while current README0.5.1 covers newer campaign;
do not copy outdated counts. Daybreak/Quantara code-claim audit still pending.

## QA / screenshots

239 local references /13 HTML files pass.42 baseline files byte-identical after
explicit README/index/main.js/HANDOFF exceptions. M02 home.css/main.js checked
exactly, header/hero markup checked except factual counter. All9 original cases
remain exact. Philosophy/approach/contact source and original links/IDs retained.
Original main portfolio source is archived in docs/redesign/archive/.

Playwright QA passes11 viewport/height pairs, no overflow/assets/font/page errors;
all11 exhibition images decode. Menu/focus/Tab/Escape, skip link, navigation,
reduced motion, no-JS fallback and both new project route returns pass. Separate
managed HTTP preview also verified Arithmos and the11-item return directory.
Screenshots use actual local source via file://; they are not Vercel/Lighthouse.
Actual viewports1440/1920/393/430 and normalized first-five full-height selected-
work images1024/1440/1920 live under screenshots/m03/. M03 screenshot manifest
records dimensions/hashes. Full-page+clip captures are needed to include the tall
featured composition; viewport-only capture clips silently to viewport height.

Hero JPEG checks permit mean channel delta<0.1/255 and fraction>16-delta pixels
<0.0002 due tiny compositor/JPEG rounding, while strict source guards prevent real
approved-design changes. Measured values are in m03/checks.json. Encoded bytes
are not asserted identical. Node syntax, asset hash checks and whitespace pass.
QA runtime remains external playwright-core1.65.2/@sparticuz/chromium158.0.0.
Default scripts/qa-obsidian.mjs output now m03; --foundation remains m01. For M04,
change output deliberately and retain older evidence. No frontend deps added.

## Next concrete task

M04 Mobile Experience: reproduce category grid with6 separate artworks, compact
featured-project composition, How We Build compact rows with glass R cube, and
mountain What's Next/contact/footer. Base cube/mountain art exists from M01.
Keep approved Desktop Hero,11 working routes/URLs and truthful stages. No further
unrequested products. All contact/social/reel actions need real destinations.
Product unification/galleries/case-copy audits are M05; motion M06; full QA and
Vercel Preview with measured Lighthouse M07. Final production requires approval.

## Sync and recovery

Use connected GitHub blob/tree/commit/ref tools; direct shell push has no token.
Compare remote tree to git write-tree, lease-check prior branch SHA, fetch and
update only our clean matching branch. Do not force over concurrent changes.
Managed preview uses ignored dist/.openai config; sync source there before HTTP
review. No secondary HTTP server needed for screenshot QA. Preserve backup/main/
CNAME/Pages workflow. Update PR35 to cumulative actual scope, keep it draft.

---

# Historical handoffs (retained)

# CURRENT — Obsidian Luxury Edition / Milestone02

Updated4 December2026 (America/New_York). Read this section, PROGRESS.md and
MILESTONE-02.md before continuing. It supersedes historical capture blockers and
M02-next-task advice below. One primary milestone per session remains the rule.

Repository Adisabeba33/rasveda-labs. Branch redesign/obsidian-luxury; draft PR35.
Recovery: backup/pre-obsidian-2026-12-03 →4ce958504fc22848e94624a4c9419fb5f9ad2997.
Previous stable checkpoint f808f8994a15c5f7737d3e7b86fcc1c9e089cbbf.
Latest verified M02 source commit: fe9fdb1e78ab167d19336fb3f421e2c4e29b4943.
No production deployment/main merge/domain change before owner approval.

## Current implementation

index.html uses the real Obsidian header/desktop hero and mobile-safe fallback.
Original logo, divider, nav, two-line title, true gold italic, description/rule/CTA,
responsive photographed orbital sculpture with masked edges. Separate mobile
sphere/four-line title,9 factual projects/3 existing domains/1 lab/infinite ideas.
No fake reel. Entire original post-hero HTML unchanged, including every project,
URL, case-study link, anchor and footer. Later section layouts are not redesigned.

Styles live in styles/obsidian/home.css, scoped through body.obsidian-home. The
root main.css and all9 case-study sources/styles are unchanged. Home maps old
palette variables to obsidian/gold and removes old orange CTA effects. Local
Baskervville400 roman/italic and Libre Caslon Text400 italic improve reference
proportions; Inter remains the sans. Original Cormorant specimen stays intact.
Font license/provenance notes are in public/fonts/obsidian/README.md.

main.js now handles menu focus cycling/Escape/selection/resize and enhances the
body. Visibility must switch immediately; animating visibility caused a focus
failure after Skip to content. Only opacity transitions now. No-JS mobile menu
and content stay visible. The real h1 includes whitespace across its two lines.

## Verification and screenshots

M01's exact-size capture blocker is RESOLVED. The shell system Chromium/CDN path
still does not work, but a separate npm QA runtime supplies Chromium safely.
Actual foundation1440/1920/393/430 captures are in screenshots/m01/. M02 also has
all4 required captures plus normalized1024 hero and1440/1920 hero-only clips.
No screenshot is resized/forged; dimensions verified directly. Evidence lives in
docs/redesign/screenshots/m02/checks.json and VISUAL-REVIEW.md.

Playwright1.65.2 + @sparticuz/chromium158.0.0 (actual Chromium158.0.8127.0) installed
outside the repository, under the task's qa-runtime directory. No site package.json
or runtime dependency/build system was added. Reproduce with OBSIDIAN_QA_RUNTIME
pointing to the external install and node scripts/qa-obsidian.mjs. Use --foundation
for the older specimen. See MILESTONE-02.md for complete commands/version pins.
Screenshots render file:// static source at actual viewports/DPR1. Independent
managed HTTP preview was also opened and its art/font/nav checked successfully.

11 viewport/height pairs pass:360/375/393/414/430,768 portrait,1024 landscape and
1024/1280/1440/1920 desktop. No overflow, failed local assets, fonts in error,
eager broken images or page errors. Skip/menu focus/Tab/Shift+Tab/Escape, real
navigation, reduced motion and no-JS fallback pass. Unused font faces may stay
unloaded; required faces must be loaded. Validator permits only explicit original
index/main.js/HANDOFF edits and checks all other43 inherited files byte-for-byte,
complete original post-hero HTML, all old anchor IDs and non-font references.
176 local references across11 HTML pages pass; Node/whitespace checks pass.

## Remaining differences and next concrete task

Ring/base geometry/engraving, sphere veins, exact font letterforms and light/gold
intensity still differ from the reference. No claim of final pixel-perfect or
Lighthouse acceptance. M03 must now reconstruct Desktop Portfolio with dedicated
individual art: Azimuth wide, Breaker/Arithmos, SŌMA/PULSE, then all remaining
legacy projects. Preserve nine existing entries and add the two requested ones
with source-verified stages/URLs. Only update count to11 once entries exist.

Current source facts in CONTENT-AUDIT remain binding: Azimuth has no route
recording/return guidance; Arithmos financial modules unimplemented at last read;
Daybreak/Quantara feature claims need current source verification. Do not invent
hardware manufacturing, store links, demos, screenshots, reel or social profiles.
Full mobile six-screen experience is M04, product shells M05, motion M06, Vercel
Preview and measured QA M07. Do not publish production as part of those previews.

## Source sync / preview

Direct shell GitHub push lacks credentials. Use connected GitHub blob/tree/commit/
ref tools, compare the created tree with git write-tree, then fetch and update the
local branch only when its prior head matches. Never force-push over concurrent
changes. Update draft PR35 to describe final cumulative scope, not only M01.

Managed preview uses an ignored dist copy/.openai config; sync changed source to
dist before refresh. No secondary HTTP server is required for screenshot capture.
Only the original Pages workflow on main deploys the public site. Keep CNAME and
workflow unchanged. The backup remains available even after this redesign branch.

---

# Historical handoffs (retained)

# CURRENT — Obsidian Luxury Edition / Milestone01

Updated3 December2026 (America/New_York). This section supersedes conflicting
historical design/deployment advice below; all old notes remain intact.

Repository Adisabeba33/rasveda-labs; branch redesign/obsidian-luxury.
Stable pre-redesign commit4ce958504fc22848e94624a4c9419fb5f9ad2997.
Remote recovery branch backup/pre-obsidian-2026-12-03 points exactly there.
Latest verified foundation source commit: 57b3dcda7db18bb18469473420fa0d2861598f32.
Subsequent checkpoint commits may record documentation only.
No main merge, production deployment or domain change is authorized yet.

## Scope and completed work

M01 source/material preparation implemented. See PROGRESS.md and docs/redesign/.
All three supplied files preserved as JPEGs: primary orbital desktop, primary
six-screen mobile and supplemental large-R poster. Do not substitute the poster
for the orbital hero. Nine legacy projects and case studies remain byte-identical.
Original glyph/favicon and all production source/config retained.

New files: styles/obsidian tokens/specimen CSS; redesign/foundation.html (noindex,
real HTML review surface);4 local WOFF2 font files/licenses;4 independent generated
decorative candidate families/12 WebPs in public/images/obsidian; reference,
asset/baseline manifests and audit/design/implementation/review documentation;
scripts/verify-obsidian-foundation.py. Only this HANDOFF was intentionally changed
among original files. Full historical section starts below.

## Checks and remaining gates

Static validation:45 original files unchanged;11 HTML pages;163 local references;
zero errors. node --check scripts/main.js and git diff --check pass. Live Chromium
iframe-width checks360/375/393/414/430/768/1024/1280/1440/1920 show no overflow,
loaded font set and no broken eager art. Real Explore button reached old portfolio.
Screenshot docs/redesign/screenshots/foundation-browser.jpg is actual1348×926.
Required exact1440/1920/393/430 screenshots remain OPEN: full-page/clip calls time
out; local Chromium executable missing; official Playwright renderer download403.
Do not rename/resize the native capture to imply those viewports. Browser metrics
are not substitute screenshots. Restore capture capability before claiming M01 QA.

## Known differences and material dependencies

Fonts are candidates, not an identified exact typeface. First desktop specimen
wrapped too much; removed13ch limit and reviewed corrected two-line title.
Hero art still has visible rectangular edge in specimen; final blending is M02.
Generated ring/engraving, sphere texture, mountain peak and cube-glyph proportions
are not exact matches. Product/category art remains to be made in M03/M04, real
product screenshots in M05; see ASSET-PLAN.md. No placeholder final images.

New product copy must reflect current source: Azimuth0.6.3-dev is an Android
instrument, no route recording/return guidance; Arithmos is foundation development,
no completed financial modules. Daybreak/Quantara old feature copy needs source
inspection. Intended portfolio total11 only once both requested new entries exist;
current website remains9. LezzGo2.com returned503; other probed links200.

## Preview/deployment

Managed preview serves an ignored dist copy of root; source changes need copying
to dist before refresh. Local ignored .openai/hosting.json points to dist. These
helpers are not a production build-system migration. Current hosting is GitHub
Pages on push to main; CNAME rasveda.dev. Vercel rasveda search returned no project
in connected personal/team scope. Do not migrate production. M07 requires isolated
Vercel Preview and actual Lighthouse measurement; no scores claimed now.

Direct GitHub shell push lacks credentials; use connected GitHub blob/tree/commit/
ref tools for authorized branch writes, then fetch and fast-forward local branch.
Never write a token into source/config. Do not force-push over concurrent work.

## Next concrete task

1. Restore exact-size capture and complete M01's four outstanding screenshots.
2. Continue M02: integrate only header/desktop orbital hero on redesign branch,
   tune typography/position/edge blending against desktop reference, preserve all
   old anchors/content; capture1440 and1920 and update visual review.
3. Keep next milestones sequential. No production deployment before final approval.

---

# HISTORICAL HANDOFF — preserved below

# HANDOFF — Project state & notes for the next session

## Ingredient.help logo correction — 29 November 2026

The owner supplied a screenshot identifying the correct shield-and-leaf logo
inside an ivory rounded square. Copied the exact original from
`Adisabeba33/Ingredients.help/public/brand/app-icon-512.png` to
`assets/ingredients-icon.png`, without raster edits. Replaced the outdated flask
on both the homepage card and the case-study hero, and removed its unused SVG.
Removed extra card padding/backing so the original icon fills the same 80px slot
as other project marks. Versioned the homepage CSS URL to refresh cached styles.

## Portfolio card logos — 29 November 2026 (superseded for Ingredient.help)

Added the existing SŌMA, PULSE and Sianelara assets to their homepage cards.
Ingredient.help reuses the exact flask SVG from its case-study hero, extracted
into `assets/ingredients-mark.svg`; no new logo was designed. All marks use the
shared 80px-high logo treatment, with intrinsic aspect ratios retained for SŌMA
and Sianelara. The ingredient mark has a light backing for contrast.

Checked the homepage in cloud Chromium: all four logos load and render without
cropping. Existing links and the Pulse Breaker playable beta remain intact.
`git diff --check` passes. The raster originals are unchanged.


## Pulse Breaker addition — 29 November 2026

Added the third portfolio family, **Games**, with Pulse Breaker as the ninth project.
`brands/pulse-breaker.html` and `styles/pulse-breaker.css` follow the existing
case-study structure with the game's navy/cyan/violet palette and system font.
The home card, footer, hero totals, metadata and README are synchronized.

Content was checked against `Adisabeba33/PulseBreaker` on `main`: README,
`docs/BRAND-AND-HUD.md`, `docs/DEPLOYMENT.md`, `web/css/breaker.css` and
`web/js/breaker-engine.js`. It describes the playable browser prototype, five
stages/endless continuation, six bonuses, directional strikes, sounds, combo and
local saves. Energy is shown as informational; Pulse Explosion, native packaging
and offline cold launch are not presented as shipped. The owner subsequently
supplied `https://pulse-breaker-six.vercel.app` as the public game address. The
homepage card and case-study CTAs/status now link there with the label
**Playable beta version**, and the card is tagged Beta.

Assets copied unchanged from that repository:
- `web/assets/brand/logo.jpg` → `assets/pulse-breaker-logo.jpg`; SHA-256
  `d08fad708b1f108b3a2f67f95bf85b86084b2b998201a9458cc52518f4f1521f`.
- `docs/screenshots/combo-energy-390.png` → `assets/pulse-breaker-gameplay.png`.
  This is an in-engine diagnostic capture with seeded combo/energy values,
  not a claim about a naturally played score.

Verified in cloud Chromium: desktop page and home card; responsive iframe
viewports of 320 and 390px; main card/case-study navigation and section anchors.
The pre-existing 300px grid minimum clipped cards on narrow screens; it now
shrinks to available width. At the 320px iframe (305px content viewport including
a browser scrollbar), the game card fits with 20px margins and document
scrollWidth equals clientWidth. No physical-phone or WebKit verification claimed.
All 129 local HTML asset/link references resolve; `git diff --check` and
`node --check scripts/main.js` pass. Preview configuration and the responsive
review harness are ignored local files, not production source.

---


> **Latest addition — PULSE (21 November 2026).** Added `brands/pulse.html`,
> `styles/pulse.css` and the product's current mint P icon as
> `assets/pulse-icon.png`. The home card and footer link to the case study;
> its launch links use `https://talkie-pulse-app.fly.dev/`, the app named in
> the product's Fly configuration. No custom PULSE domain was found in source.
> Product copy was checked against `Adisabeba33/talkie-pulse-` at commit
> `9ba3099e2a03c6340869a2dc5ed9b27c51f1aece`: README, default-skin tokens,
> PWA manifest, floor control, walkie, pager, map, station, video and personal
> chat encryption implementations. Status: **working web prototype / PWA**;
> native apps are a further track. The radio visual is explicitly an illustration.
> The earlier verification notes below remain historical context for the other brands.

> **Read this first.** This is a self-contained brief so a fresh chat can pick up
> without re-deriving context. It was last updated after the **portfolio-sync
> session (August 2026)**, which re-verified the reachable product repos against
> their case-study pages, rewrote the ones that had drifted, and added a second
> portfolio family for the art house.
>
> **Repo access is per-session and was narrower this time.** Reachable:
> `Ingredients.help`, `Soma`, `name-laboratory`, `Duke-lume`, `rasveda-labs`.
> **Not reachable:** `lezzgo2`, `Daybreak`, `Quantara` — their pages were left
> exactly as the previous verification left them and are marked *unverified this
> session* below. Do not assume they are still accurate; re-read those repos when
> they are in scope.

## What this website is

**Rasveda Labs** — a brand-house / venture-studio site presenting the parent
company and its portfolio of brands. Dependency-free **static site** (plain
HTML/CSS/JS, no build step). Deployed to **GitHub Pages** on every push to
`main`.

The portfolio is split into **two families** on the home page: *Technology &
consumer ventures* (seven) and *Art & culture* (one — Duke&Lume). Each family is a
`.brand-group` heading followed by its own `.brand-grid`; a brand changes family
by moving its `<article>` between the grids.

- **Live:** https://adisabeba33.github.io/rasveda-labs/
- **Deploy:** `.github/workflows/pages.yml` (runs on push to `main`; `.nojekyll` present)
- Name is written **"Rasveda Labs"** (not "RasVeda").

### File structure

```
index.html              # Home: hero, philosophy, brand portfolio grid, approach, contact
styles/main.css         # Home-page styles (dark saffron theme)
scripts/main.js         # Home-page nav / scroll-reveal
assets/favicon.svg
assets/<brand>-logo.png # One logo per brand (ingredients.help has no raster — inline SVG on its page)
brands/<brand>.html     # One case-study page per brand
styles/<brand>.css      # One stylesheet per brand (its own identity)
```

---

## Current status of each brand

### Family 1 — Technology & consumer ventures (7)

| Brand | Page | Verified vs code | Status on page |
|-------|------|------------------|----------------|
| **LezzGo2** | `brands/lezzgo2.html` | ⚠️ **Not verified this session** (repo out of scope). Last pass: Next.js 16 + Supabase; live-map, ephemeral avatars, temp chat rooms, Live Reporters, privacy-by-design all real | "Working MVP on Supabase" |
| **SŌMA** | `brands/soma.html` | ✅ **Re-verified.** Next.js 15 · React 19 · Prisma/Postgres; deterministic taste engine `ENGINE_VERSION = "v9"`, **895** strains in `src/lib/strain-data.ts`. **No OCR**; OpenAI optional and never touches scores. **New since last pass:** a 21+ age gate with a versioned acknowledgement, email verification / password reset via hashed single-use tokens, account deletion, onboarding by *describing* a flower or an experience (with contradictions surfaced), a Learn section of 8 articles, and the Taste Blender's arc-control redesign | "Functional MVP · pre real-menu validation" |
| **Ingredient.help** | `brands/ingredients.html` | ✅ **Re-verified — page rewritten, it had drifted furthest.** See the note below | "Working product · catalog still small" |
| **Daybreak** | `brands/daybreak.html` | ⚠️ **Not verified this session** (repo out of scope). Last pass: React 18 · Vite · PWA; client-side, tested habit core; Claude Haiku voice parsing optional (bring-your-own key) | "MVP in personal testing" |
| **Quantara** | `brands/quantara.html` | ⚠️ **Not verified this session** (repo out of scope). Last pass: full engine on branch `claude/build-quantara-app-lSA0Y`, **not on `main`** — 9 L1 detectors, ~8 L2 composers, matrix runner 5×3×3, null-test, two audits | "Site under development" |
| **PULSE** | `brands/pulse.html` · `styles/pulse.css` | Verified 21 November 2026 against `talkie-pulse-`: Go server + JavaScript web client; floor-controlled PTT, pager, public waves and stations, code-gated map and optional speaker video; WebCrypto for personal-chat text/files | "Working web prototype · Installable PWA" |
| **Sianelara** (engine codename *Word Laboratory*) | `brands/sianelara.html` · `styles/sianelara.css` | ✅ **Re-verified, page updated.** Repo `name-laboratory`, now **v0.54.0** (was v0.47.0). Pure-TS meaning-first engine, single `analyzeMeaning()` seam, seeded mulberry32 RNG; **284** tests green across 5 files (page previously said 121). 5 Vercel functions unchanged. **New since last pass:** per-language phonotactics *and* per-language grammatical morphology so each of the 12 species has its own accent; on-device lexicon de-duplication by form and by meaning (a first prototype of "proof of meaning"); **optional Supabase sign-in with cloud lexicon sync under RLS** (this was listed as roadmap on the old page — it has shipped); a measured Capacity benchmark instead of an asserted figure | "Engine + LLM passes run end-to-end" |


### Family 2 — Art & culture (1)

| Brand | Page | Verified vs code | Status on page |
|-------|------|------------------|----------------|
| **Duke&Lume** | `brands/dukelume.html` · `styles/dukelume.css` | ✅ **New this session.** Repo `Duke-lume`: Next.js 15 · React 19 · Tailwind **v4** · framer-motion · next-view-transitions. **49 works across 8 collections** (counted from `src/content/`; the repo README still says "thirty works" — the data wins). Every route built; Vitest content tests + Playwright e2e at desktop and 320px. Contact via Resend, degrading honestly without a key. Commerce fields exist in the model but are unset, and the artwork page prints only what is set. **Live at `www.dukelume.com`** (confirmed by the founder — the sandbox proxy blocks outbound checks, so liveness cannot be curl-verified from a session) | "Live · dukelume.com" |

**Portfolio count is 9** (seven technology ventures, one game and one art house). Duke&Lume is filed separately on purpose — it is an art
project, not a technology venture, and the two are judged by different measures.

**Why ingredients.help was rewritten.** The old page described the product's *first*
identity — "food additives in plain language" with a 30-additive catalog and a
20-rule Laboratory, explicitly "no AI shipped". The repo has moved a long way past
that. It is now **scanner-first**: barcode / photo / brand-name all converging on one
pipeline, three lenses (human food, cosmetics/INCI, pet food), a Claude-written report
whose score is *arithmetic* over five model-rated factors at temperature 0 and which
is validated before display, comparison, a dry-matter shelf for pet food, a diary that
finds cross-product interactions, discovery + confirmation, and a contribution ledger
paying in subscription days. Counted from the repo today: **325** ingredient pages
(317 E-numbered + 8 base foods), **214** interaction rules (engine v1.17.0), **377**
INCI names, **19** allergens, **10** pet hazards, **20** cosmetic concern classes,
**1,115** tests across 94 files. `docs/product-overview.md` in that repo is the best
single source for its copy. Its honest gaps — no billing wired, small verified catalog,
no mobile app, no marketing — are stated on the page and should stay there.

---

## What was done in the last session (portfolio sync, Aug 2026)

1. **Re-read every reachable product repo** — `Ingredients.help`, `Soma`,
   `name-laboratory`, `Duke-lume` — README, `package.json`, source tree, data files,
   tests. Counts in the copy were re-counted from the repositories, not carried over.
2. **Split the portfolio into two families** on the home page (`.brand-group` +
   two `.brand-grid`s), moved the hero stat to `6 technology ventures / 1 art house`,
   and moved the "What's next" card to the end of both grids.
3. **Rewrote `brands/ingredients.html`** for the scanner-first identity. New signature
   visual: the twenty-second ladder (score → verdict → four points → the working) as a
   `.ig-scan` card, plus a counted `.ig-figures` block. The Laboratory risk meter is
   kept but reframed, and its second example is now the tea + wholegrain iron rule
   (verified present, `risk: "low"`) rather than the gum synergy.
4. **Built `brands/dukelume.html` + `styles/dukelume.css`** in the gallery's own
   tokens (paper `#F5F3EF`, surface `#FAF9F6`, bronze `#8B7252`, dark room `#151716`,
   Cormorant Garamond + Inter — the repo comment records that Instrument Serif was
   rejected as too narrow). Signature visual: three real works hung with museum labels.
5. **Updated `brands/soma.html`** (two new feature cards, the age gate, the refreshed
   auth card, a Status section) and **`brands/sianelara.html`** (284 tests, per-language
   accents, lexicon de-duplication, shipped cloud sync, Supabase in the stack).
6. **Verified all five pages** with headless Chromium: no JS errors, no horizontal
   overflow, screenshots reviewed. Fixed a real contrast bug found that way —
   `.dl-prose p` was overriding `.dl-section--dark p` on the dark section.

**Three artwork images** were downscaled from `Duke-lume/public/artworks` to 560px
and saved as `assets/dukelume-*.jpg` (~220 KB total); the gallery's own
`public/brand/wordmark.svg` became `assets/dukelume-mark.svg`.

---

## Conventions for building/editing a case-study page

Each `brands/<brand>.html` is a standalone page that:
- Links its own `../styles/<brand>.css` and Google Fonts for that brand.
- Has a sticky top-bar with a `← Rasveda Labs` back-link to `../index.html#brands`.
- Opens with a hero (logo or inline-SVG mark, eyebrow, H1, lead, `Role / Stack / Status` meta row).
- Follows with product / architecture / features (card grid) / design / stack (chips) / status.
- Includes **one signature visual** (SŌMA's match medallion, LezzGo2's live-map,
  ingredients.help's twenty-second scan card, Duke&Lume's hung wall). Prefer pure
  CSS/SVG; real imagery is fine when the product *is* the imagery, but downscale it
  (Pillow is installable via `pip`; there is no ImageMagick or sharp in the sandbox).
- Ends with a CTA + footer and a small inline `reveal` IntersectionObserver script
  (copy from any page). Respect `prefers-reduced-motion`.
- Carries its **own visual identity** — do not reuse the dark saffron home theme.
- **Match the real product's palette + fonts** (read the repo's `tailwind.config`/
  `globals.css`/`layout.tsx`) rather than inventing one.

### Logo-on-page technique
- Logo on a matching background → `mix-blend-mode` (Daybreak cream → `multiply`; LezzGo2 black → `screen`).
- Gradient-on-white logo (Quantara) → white rounded "plaque".
- No raster logo (ingredients.help) → build a clean inline-SVG mark in the brand colors.

---

## Truthfulness rule (important)

The whole point of this site is **honest** portfolio copy. Label real state
plainly (concept / prototype / MVP / working product). Never claim a feature the
code doesn't have (past traps: SŌMA's non-existent "OCR", Quantara's
fully-described-but-absent engine). When a repo and its page disagree, the **code
wins** — or, if code may exist elsewhere, ask the founder before publishing.

Two failure modes, and the second is the one that bites now that the products are
moving fast:

1. **Overclaiming** — the page describes something that isn't built.
2. **Underclaiming** — the page still describes a product the team has outgrown.
   ingredients.help spent this session's rewrite recovering from exactly that: the
   page was honest, tested and a full identity out of date.

Prefer figures you have just counted from the repository over figures inherited from
a previous version of a page or from a repo's own README (Duke&Lume's README says
"thirty works"; the content files hold 49). If a number can't be counted, don't print
a number — "800+ everyday foods" is better than a precise figure you can't defend.

---

## Deploy / git workflow

PRs from earlier sessions are merged. Treat new work as fresh:

```bash
git fetch origin main
git checkout -B claude/<your-branch> origin/main
# ...make changes...
git add -A && git commit -m "..."
git push -u origin claude/<your-branch>
```

Then open a PR to `main` and merge it (Pages auto-deploys on merge). Verify each
page with a headless Chromium screenshot before shipping (the sandbox proxy blocks
Google Fonts — that `ERR_CONNECTION_RESET` console error is expected and harmless;
fonts load fine on the live site).

- Do **not** put model identifiers in PR titles/bodies/commit messages.

## Nice-to-haves / backlog
- **Re-verify LezzGo2, Daybreak and Quantara** when those repos are in session scope.
  They were not readable during the August 2026 sync and their pages are the oldest
  copy on the site.
- Quantara: merge `claude/build-quantara-app-lSA0Y` to `main` and host it so the
  case-study page's "runs end-to-end" claim maps to a live deployment.
- Custom domain (e.g. `rasveda.com`).
- Per-project "Available for acquisition" one-pagers (founder is exploring selling
  matured MVPs — but the immediate priority is growing users, not selling).
