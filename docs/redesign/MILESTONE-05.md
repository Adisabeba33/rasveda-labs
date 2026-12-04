# Milestone 05 — Product pages

4 December 2026 (America/New_York). Branch redesign/obsidian-luxury, draft PR35.
Previous stable checkpoint:d9a10b62ecaa719f783005045946502183a6b4de.
No production/main/domain changes. Stack remains static HTML/CSS/JS.

## Delivered

All eleven original product routes now share the reference Screen03 structure:
original Rasveda header, compact native-disclosure navigation, All projects,
large cinematic product scene, original available mark, category/name/slogan,
source-backed description, actual stage, real actions, available interface/gallery
material, feature rows and explicit current limitations. Desktop uses a large
photographic split composition. At mobile widths, the image leads and the real
HTML content/controls follow. No whole-page raster, invented Demo or store link.

Real galleries:Azimuth (three original Android-renderer images), Arithmos (actual
synthetic PWA screenshot), Breaker (existing in-engine capture, earlier checkpoint),
Duke&Lume (three original artworks). All files are linked directly without JS.
Optional native-dialog viewer adds previous/next, arrow keys, Tab containment,
Escape, close and focus restoration. Header dropdown also supports Escape.

Existing long-form case-study narratives remain on their original routes inside
Case study & design notes. They are explicitly identified as earlier narrative /
design targets, not current feature certification. All eleven pre-M05 HTML sources
are archived byte-for-byte in archive/cases-before-m05. Old fragments and href
navigation destinations remain. Original CSS/assets/favicon/OG fields are retained
in the repository; current case pages now load shared local fonts/CSS. Canonical
URLs remain and missing canonicals were added. Description/theme metadata updated.

Homepage HTML, all M02/M03/M04 home styles and home scripts are byte-identical to
M04. The original nine case HTML files are intentionally changed in this milestone;
previous reports saying they are unchanged refer to their historical milestones.

## Facts and provenance

Freshly read all eleven product READMEs. Their blob SHAs are unchanged from M03.
Additional direct source reads resolve conflicts (m05-source-evidence.json):

- Breaker0.5.1 header supersedes older README sections:twenty authored stages,
  Endless21, eleven training bonuses, Pulse Explosion/Sniper. Corrected stale
  five-stage and unimplemented-explosion statements in the retained narrative.
- Daybreak README says voice later, but MorningView imports VoiceCapture and ai.ts
  implements optional speech-to-task parsing. Current page says personal testing;
  user-supplied key is stored in browser storage, and public launch needs a proxy.
  No API keys, speech, personal tasks, credentials or financial records were used.
- Quantara main has a minimal README. Inspected development commit
  009f5d608a50fb8e746d6c6fad6c1d74329ecf1b, its README, State and Narrative code.
  Code exists; no independent validation, profitable predictions or public release
  is claimed. Current stage explicitly development prototype.
- Arithmos browser beta remains separate from native foundation. Existing genuine
  screenshot uses synthetic memory-only demo. No verified public PWA URL.
- Azimuth current source has no route recording/return guidance. Gallery captions
  distinguish simulated-bearing design demo and native unavailable-data captures.
  Used unchanged original website favicon; did not invent the sample's A emblem.
- Other current summaries use documented product scope, not fresh end-to-end
  acceptance claims. LezzGo README has mixed roadmap statements for rooms/push/
  reporter tools; these are not advertised as universally available.

Two new original Azimuth renderer WebPs and original favicon copied from source
through GitHub. m05-asset-manifest.json records hashes, source evidence records
upstream blob IDs. Existing official marks/artwork are untouched. No generation
was needed in M05. The Arithmos original logo remains unapproved/unavailable;
its name is real HTML instead of a fabricated brand mark.

## Validation

Playwright-core1.65.2 / Chromium158.0.8127.0 in an external QA runtime.
121 page/viewport combinations:all11 routes at360,375,393,414,430,768,
1024 portrait/landscape,1280,1440,1920. No document overflow, failed local assets
or JS errors. One real h1 per route, all visible gallery/hero assets decoded.
Opened every retained narrative at360 and decoded its original images; no overflow.
15 interaction groups:menus, all eleven portfolio returns, four gallery viewers,
keyboard/Escape/focus restoration. No-JS disclosure/image-link checks on four
representative routes. Native modal's single-image Tab behavior was made explicit
with a short focus cycle after the initial QA caught an empty focus state.

Final visual refinement moved the conceptual-image caption away from the mobile
slogan.44 page/viewport checks plus the interaction/no-JS groups were repeated
at393/430/1440/1920, refreshing all final captures. Only whitespace formatting and
removal of an old decorative sun glyph followed the full121 pass. Final44 pass
covers the final rendered files. Original narrative archives remain unchanged.

Static verification:470 local references /13 primary HTML pages;33 baseline files
unchanged after authorized homepage/case exceptions. All eleven pre-M05 archives
match the stable source. Original case IDs/href destinations remain. Asset manifests,
node syntax and git diff --check pass. No changed home source/styles/scripts.

Managed HTTP preview verified actual homepage → Azimuth → image dialog → next
native screen → close/focus restoration. HTTP pass preceded the final isolated
caption positioning change; final44 checks cover that adjustment. No Vercel or
Lighthouse/physical-device score is claimed.

## Visual review and remaining differences

Compared actual393 product/gallery capture directly against top-right Screen03 of
mobile-reference.jpeg, alongside final1440 split view. Reviewed Arithmos393,
Breaker430, PULSE393 and Ingredient430 captures for their individual identity.
Common hierarchy, dark photo fade, serif name, original mark, pill actions and
three-image Azimuth strip are present. Saved actual393/430 for every product;
1440/1920 for Azimuth/Arithmos/Breaker. m05-screenshot-manifest.json records them.

Not pixel-identical:generated compass angle/material, font weight/glyphs, factual
stage line and spacing differ. Real Android screens replace the sample's fictional
three-phone interfaces; no mountain/elevation screenshot was fabricated. Original
website compass favicon differs from the mockup's A mark. No unsupported Demo
button, route recording or reverse-navigation capability is copied from the sample.

Missing material:verified current UI gallery sets for SŌMA, PULSE, Ingredient.help,
Daybreak, LezzGo2, Quantara and Sianelara. These pages retain individual cinematic
art and full current facts/case narratives but do not expose fake Screenshots
buttons. Arithmos approved original logo and verified public demo URL are also
unavailable. More images may be collected from actual running products in a later
content pass; these gaps are not visual placeholders or completed gallery claims.

Next:M06 motion/polish, direct reference microgeometry/blending review, reduced
motion and current missing-material follow-up. Then M07 isolated Vercel Preview,
full accessibility/link/performance measurements and owner review. No merge or
production release before approval.
