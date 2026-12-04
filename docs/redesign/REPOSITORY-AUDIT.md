# Repository and deployment audit

3 December2026 (America/New_York). Repository: Adisabeba33/rasveda-labs.
Default branch main. Baseline commit:
`4ce958504fc22848e94624a4c9419fb5f9ad2997`.
Baseline tree: `7167457d673fc7224f7ea4cebe8a2e4eef95803c`.
46 tracked files captured in `baseline-files.json` before edits.

## Architecture

Static, dependency-free HTML/CSS/JS, no package.json or bundler. Root index.html
and nine brands/*.html routes; nine independent case-study styles plus main.css;
main.js provides nav toggle/Escape handling, reveal, sticky state, current year.
Case pages have independent inline enhancement scripts. No repository AGENTS.md
was present. Owner's session instructions take precedence over historical HANDOFF
advice to merge to main or use CSS/SVG for imagery.

All nine case studies include product descriptions, stage/stack and working URLs
where known. No form action, server API, analytics script, cookie banner, legal
route, reel video, YouTube or Instagram account link was found in site HTML.
Do not fabricate those to fill the mockup. GitHub repository profile is known;
it is not confirmation of every social-network icon in the reference.

Existing header and footer logo assets, favicon and Apple icon are retained.
Home canonical is https://rasveda.dev/; page-specific canonicals exist on some
case pages. Title, description and OpenGraph fields are present. No og:image,
sitemap.xml, robots.txt or dedicated legal routes were present. Preserve existing
metadata and evaluate additions at M07 without claiming current SEO scores.

## Hosting

CNAME contains rasveda.dev. `.github/workflows/pages.yml` uploads root and deploys
to GitHub Pages on push to main (or manual workflow dispatch). Branch push does
not trigger that workflow. Current domain HTTP reachability results are recorded
in `external-link-check.json`; HTTP success does not prove product functionality.

Vercel list_projects search rasveda returned no project under the connected
personal account or team `team_eLduCmvqai5ShoH74fBYJBEz`. This proves only that no
match was returned in this connection, not that no other account owns a project.
No Vercel/domain settings changed. No production release in M01.

## Recovery

Remote backup branch: `backup/pre-obsidian-2026-12-03`, exactly the baseline SHA.
Working branch: `redesign/obsidian-luxury`. To inspect the old site, checkout the
backup in a separate worktree. Do not force-reset another agent's working tree.
A later rollback of an approved production deployment must be a separate explicit
action; M01 needs no rollback because no public source file was changed.

Git clone/read succeeds locally. Direct GitHub push lacks a shell credential in
this session, so authorized source writes use the GitHub connector (blob/tree/
commit/ref). No token is written to disk. After connector writes, fetch branch
and fast-forward local checkout to the verified remote commit.

## Preservation baseline

All original source/assets are hashed in baseline-files.json. Foundation adds
new files only, except prepending a new section to HANDOFF while retaining all
historical notes. The M01 static validation checks every baseline file other
than the intentionally updated HANDOFF against its original SHA-256. This also
covers original logo bytes and the deployment workflow/CNAME.
