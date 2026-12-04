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

M01 exact-size captures resolved. Owner approved M02 hero screenshot. M03 portfolio
implemented:11 individual exhibitions,30 responsive art derivatives, two working
new product routes, factual Arithmos PWA/native distinction. Source and screenshot
checks protect approved Hero and original9 case-study files.

Next is M04 Mobile Experience: reproduce the six reference screens' mobile content
structure, separate category artwork, compact featured-project grid, How We Build
rows with glass-cube sculpture, and mountain closing/contact/footer. Preserve the
approved desktop header/hero. Mobile draft currently uses a readable single-column
portfolio fallback, not the finished six-screen design. All real project links and
source facts remain binding. No production release; product-shell work is M05.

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
