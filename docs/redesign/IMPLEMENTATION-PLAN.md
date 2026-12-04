# Implementation plan

One primary milestone per session. Existing stack remains dependency-free
HTML/CSS/JavaScript. No framework migration, production hosting migration or
publication is necessary to establish the design foundation.

| Milestone | Deliverable | Gate |
| --- | --- | --- |
| 01 Foundation | Audit/recovery, saved references, isolated tokens/type, primary art candidates and inventory, live specimen + documented captures | No production source regression; foundation checks; limitations recorded |
| 02 Desktop Hero | Integrate logo/header/nav and orbital hero into branch homepage, photographic edge blending, reference-sized typography | Actual1440/1920 screenshots compared to desktop; keyboard/nav verified |
| 03 Desktop Portfolio | Image-led asymmetric five-feature layout and all remaining legacy projects, Azimuth/Arithmos factual entries |11 intended entries, all original links and pages preserved; no placeholder art |
| 04 Mobile | All six mobile compositions, six category assets, mobile sphere composition, featured grid and contact |393/430 real captures;360/375/414, tablet and desktop regressions |
| 05 Product Pages | Common luxury shell, retain existing case-study information, new Azimuth/Arithmos pages, real screenshots | Every product route; facts cross-checked against current product source |
| 06 Motion & Polish | Subtle reveals/hover, image blending/material refinement, reduced motion | Repeated side-by-side visual review; no layout-changing motion |
| 07 QA & Deployment | Whole responsive matrix, links/accessibility/performance, isolated Vercel Preview | Preview URL plus measured Lighthouse, remaining differences listed; owner review |

## Current state and next concrete task

M01 screenshot blocker resolved on4 December2026; four exact-size captures saved.
M02 header/hero implemented, screenshots and browser QA pass; owner acceptance of
fine visual differences remains pending. See MILESTONE-02.md and VISUAL-REVIEW.md.

M03: build the desktop asymmetric portfolio using the approved reference. Create
separate product artwork, start with Azimuth full width and the paired Breaker /
Arithmos and SŌMA / PULSE rows, then retain the remaining six existing projects.
Verify current product source before rewriting copy; preserve case-study URLs,
all original section anchors, and originals in assets/. Add Azimuth/Arithmos
entries only with factual development labels and real destinations. Update total
to11 only when both entries exist. Capture1440/1920 and mobile regressions again.
No production release. Full mobile/product-page work remains M04/M05.

## Content and image dependencies

`CONTENT-AUDIT.md` records nine preserved entries plus two requested additions.
`ASSET-PLAN.md` records existing originals, four generated candidates and missing
product/category imagery. Primary decorative preparation is done in M01; final
product/category sets are produced alongside their consuming M03/M04 layouts.
No missing asset may silently become a final stock photo, SVG or screenshot crop
containing baked-in UI. Individual product screenshots must be verified real.

## Release boundary

`backup/pre-obsidian-2026-12-03` points to the untouched baseline.
`redesign/obsidian-luxury` is the implementation branch. Main remains untouched.
The only existing automatic deployment workflow listens to main. Never merge or
manually run it before owner approval. Vercel Preview is explicitly authorized;
production deployment is not. No Rasveda Vercel project was returned by connected
personal-account or team searches in M01; preserve rasveda.dev/GitHub Pages.
Create an isolated Vercel project/preview at M07 if the account still has no
matching project. Do not attach/change the existing production domain then.
