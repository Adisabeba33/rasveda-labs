# Restore the original artwork · 10 December 2026

The owner rejected the published square-logo presentation and asked to restore
the previous design. The task is a visual rollback; it does not create another
logo treatment. Original layout/artwork baseline:667590c2596d5b82de1a002ba12b17d34a223a08.
Pre-restoration production checkpoint:561896eb99e9055cb7e61247e2765fce9401aa7e.
The owner's earlier main-publication instruction remains applicable to this fix.

## Restored

- index.html: original Azimuth/PTT banner images and responsive srcsets; Toolbox
  returns to its pair of actual interface previews. The mobile PTT card returns
  to the original two-column layout. Current project names remain.
- brands/pulse.html and brands/pulse-azimuth.html: original cinematic photographs,
  fades, small product marks and original composition. Earlier social metadata
  is restored with the current product names.
- brands/toolbox.html: original interface hero and instrument sections, without
  the three newly inserted square marks. Level/Caliber names and links remain.
- Removed branding.css and every stylesheet reference/class that enabled the
  rejected artwork/grid treatment. Original home.css, product.css, toolbox.css,
  photographs, galleries, favicon and studio mark are unchanged.
- Two title max-width rules in mobile.css wrap the longer names on the original
  cards. The stylesheet URL is versioned to load these rules on existing devices.
- The owner-supplied JPEGs remain unmodified reference assets in the repository.
  AGENTS.md and README record that banner photographs must be preserved and any
  future logo integration belongs inside pages without a visible square block.

## Verification

The source attributes of every image in all four restored HTML pages match the
pre-branding baseline exactly (only name text in alt attributes differs). Static
reference/preservation verification checks537 references,14 pages and33 original
baseline files without errors. The approved homepage header/hero is unchanged.

Chromium158 checks12 combinations for home/Azimuth/PTT at393,430,1440,1920 with
actual captures, no overflow, missing images or JS errors, and no inserted square
logo JPEGs. Existing Toolbox QA passes10 viewports360–1920, images, minimum44px
actions, mobile category/collection/anchor/menu/return and no-JS flows. Final home
captures include the two mobile title-wrap corrections. Captures/reports are in
screenshots/restore-artwork/. Whitespace and JavaScript syntax checks pass.

Visually inspected desktop/mobile portfolio and Azimuth intro, mobile PTT and
Toolbox exhibits, and desktop/mobile Toolbox hero. The original imagery and
composition are restored. Current full product names remain, with natural line
wrapping. Technical checks establish correct restoration, not owner acceptance
of the rejected branding work or approval of a future logo treatment.

## Publication

Published restoration:52a665ca13f374f2ca3429dec3f3fbc52fb89a5c.
Vercel and GitHub Pages workflow47 succeeded. All20 public HTTP checks on both
domains match the restored source bytes:home, three product pages, shared styles
and the original photographs/interfaces. Evidence:artwork-restoration-live-checks.json.

The restoration is complete. Next:owner visual review.
