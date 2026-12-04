# Obsidian Luxury — publication for owner review

4 December 2026 (America/New_York).

The owner requested main publication for real-world review, then explicitly asked
to finish the work. After rechecking the source build,507 local references and
all11 project routes, PR35 was marked ready and merged with an expected-head lease.
This supersedes the earlier pre-release main/publication hold for this release.
It does not assert final pixel-perfect acceptance or completion of every quality
and optional material target.

- Source PR head:05be278a3683024cb834aeb34f35ace3ba4e7c52.
- Published merge:23fd6f5b811be677c823b63b488f1af14c90f165.
- Primary website:https://rasveda.dev/.
- Vercel website:https://rasveda-labs-obsidian.vercel.app/.
- PR:https://github.com/Adisabeba33/rasveda-labs/pull/35 (merged).
- GitHub Pages run47352283368 completed successfully.
- GitHub Vercel commit status reported success for the published merge.
- Recovery:backup/pre-obsidian-2026-12-03 at4ce958504fc22848e94624a4c9419fb5f9ad2997.

## Verification

All12 public HTML routes (home+11 products),4 principal stylesheets,3 scripts
and2 Hero image variants returned successfully on Vercel and matched the source
bytes of23fd6f5. Evidence:release/live-http-checks.json (21 successful checks).
The primary custom domain also returned the Obsidian homepage with11 projects.
Browser directly verified public Vercel home → Azimuth → portfolio, then verified
https://rasveda.dev/ and retained the primary-domain page for owner review.
No sign-in is needed to view either production site. Earlier protected branch
Preview required Vercel authentication; that is distinct from the public site.

Local pre-release browser evidence remains under screenshots/m06 (home11 viewport
pairs; product121+44 combinations; motion/fallback checks). These were actual
rendered screenshots. No additional public viewport captures are claimed here.

## Quality limits still open

Lighthouse13.7.0 was attempted on the live site but the executor's HTTPS proxy
certificate was not trusted by its bundled Chromium (ERR_CERT_AUTHORITY_INVALID).
The earlier direct-network attempt had no response. No certificate bypass was
used, and no0/100 output from a failed navigation is a valid website score.
Google PageSpeed was also attempted; its shared API quota was exhausted. Therefore
Performance90+/Accessibility95+/Best Practices95+/SEO95+ remain unmeasured targets,
not passed gates. Repeat Lighthouse in an ordinary browser/network environment.

Six optional verified UI gallery sets remain absent:SŌMA, PULSE, Daybreak,
LezzGo2, Quantara, Sianelara. Their pages and individual art/real project links
are present; no fake screenshots were substituted. Arithmos approved original
mark and verified public PWA URL remain open. Previously documented material/font
and factual-copy differences from raster references remain for owner review.

The Vercel connector returned403 for project creation and404 for inspecting the
existing project's deployment, despite its successful GitHub integration and
working public URLs. No repeated project creation or security weakening was used.
GitHub's existing integration published main automatically. DNS/domain attachment
was preserved. No mail was sent by the site and no real product/user data was used.

Publication is complete; full design/quality acceptance is pending the owner and
the explicitly listed remaining evidence/materials.
