# Rasveda Labs — Website

The official website for **Rasveda Labs**, a brand house and venture studio that
owns and operates a portfolio of consumer and technology brands at the
intersection of sensory experience, science and everyday wellbeing.

> **Rasveda** — from *rasa* (essence, flavour) and *veda* (knowledge):
> *the knowledge of essence.*

## Portfolio

The portfolio contains thirteen entries, including Rasveda Toolbox and its digital instruments.

**Technology & consumer ventures**

| Brand | Category |
|-------|----------|
| **LezzGo2** | Live-map social |
| **SŌMA** | Sensory sommelier |
| **Ingredient.help** | Scan & verdict — food, cosmetics, pet food |
| **Rasveda PTT** | Social walkie-talkie — live voice, pager, team map & radio |
| **Daybreak** | Voice & AI planner |
| **Quantara** | Market intelligence |
| **Sianelara** | Institute of Meaning |
| **Rasveda Azimuth** | Android compass & sensor instrument · in development |
| **Arithmos** | Personal finance PWA beta · native foundation in development |
| **[Rasveda Toolbox](brands/toolbox.html)** | Digital instrument collection: Rasveda Level and Rasveda Caliber |

Rasveda Level is the sensor-based level and inclinometer; Rasveda Caliber is the
construction and engineering calculator. Owner-supplied logo reference files are retained in
`assets/rasveda-{level,caliber,azimuth,toolbox,ptt}-logo.jpg`. The photographic
banners and prior page artwork were restored after owner feedback on 10 December
2026. These square references are not displayed as banners or pasted into pages.
Future logo integration belongs inside product pages without a visible square
background. Current product names and existing URLs remain compatible.

**Games**

| Brand | Category |
|-------|----------|
| **[Pulse Breaker](https://pulse-breaker-six.vercel.app)** | Portrait arcade · Playable beta version |
| **[Rooftop Open](brands/rooftop-open.html)** | Single-player 3D tennis · [Play the web prototype](https://rally-edge-pied.vercel.app/) |

**Art & culture**

| Brand | Category |
|-------|----------|
| **Duke&Lume** | Digital art gallery |

Duke&Lume is deliberately not filed with the ventures: it is a body of work, not a
product, and it is judged on the work rather than on shipped features.

## Tech

A dependency-free static site — plain HTML, CSS and JavaScript. No build step,
no framework. It can be opened directly in a browser or served by any static
host (GitHub Pages, Netlify, Cloudflare Pages, etc.).

```
.
├── index.html            # Home: hero, philosophy, portfolio grid, approach, contact
├── brands/<brand>.html   # One case-study page per brand
├── styles/
│   ├── main.css          # Legacy base styles; Obsidian overrides in styles/obsidian/
│   └── <brand>.css       # One stylesheet per brand — its own identity
├── scripts/
│   └── main.js           # Mobile nav, scroll reveal, small enhancements
└── assets/               # Logos, marks, favicon, case-study imagery
```

## Run locally

Just open `index.html` in a browser, or serve the folder:

```bash
# Python
python3 -m http.server 8000

# Node
npx serve .
```

Then visit <http://localhost:8000>.

## Deployment (GitHub Pages)

The repo ships with a GitHub Actions workflow (`.github/workflows/pages.yml`)
that deploys the site on every push to `main`.

**One-time setup:** in the repository, go to **Settings → Pages → Build and
deployment → Source** and select **GitHub Actions**. After that, each push to
`main` publishes automatically; the live URL appears in the workflow run and
under Settings → Pages.

A `.nojekyll` file is included so Pages serves the files as-is without Jekyll
processing.

## Editing content

- **Brand copy** lives in the `#brands` section of `index.html`. Each brand is a
  `.brand-card` — update the name, tag and description, and set a per-brand
  accent colour via the inline `style="--accent:#..."`.
- **Colours & type** are defined as CSS custom properties at the top of
  `styles/main.css` (`:root`).
- **Categories** are `.brand-group` blocks between the grids. A brand moves family
  by moving its `<article>` into the other `.brand-grid`.
- **Contact email** is set on the CTA button in the `#contact` section.

> **Copy is verified against the product repositories, not written from memory.**
> When a repo and its case-study page disagree, the code wins. Label the real
> stage plainly (concept / prototype / MVP / working product) and never claim a
> feature the code doesn't have. See `HANDOFF.md` for the last verification pass.

## Obsidian Luxury redesign branch

The header/hero and asymmetric11-project portfolio are implemented on
`redesign/obsidian-luxury` (draft PR35). Existing9 case-study pages remain intact;
Azimuth/Arithmos have working local pages and factual development labels. Source,
asset provenance, actual screenshots and remaining differences are documented in
`docs/redesign/MILESTONE-03.md`, `VISUAL-REVIEW.md`, PROGRESS.md and HANDOFF.md.

The owner approved the M02 hero screenshot. It is preserved while mobile/category
and common product-page work continue. Main/production/domain are unchanged;
Vercel Preview and measured Lighthouse remain a later milestone. No frontend
framework, package.json or runtime dependency is introduced.

## Obsidian mobile checkpoint (M04)

Mobile homepage categories/filters, compact portfolio, craft and mountain closing
are implemented on the redesign branch. See docs/redesign/MILESTONE-04.md for
actual screenshots, tests and remaining differences. Common product pages are
next (M05). Production is unchanged.

## Obsidian product-page checkpoint (M05)

All eleven routes use the common luxury product-page system. Genuine available
galleries, current factual summaries/stages and retained case narratives are
integrated. See docs/redesign/MILESTONE-05.md for121+44 browser checks, actual
screenshots and missing gallery material. Homepage and production are unchanged.

## Obsidian finish checkpoint (M06)

Finite motion, reduced-motion/fallback checks, cube edge blending and a genuine
Ingredient.help UI gallery are implemented. See docs/redesign/MILESTONE-06.md for
actual captures and validation. Next is isolated Vercel Preview and measured QA;
production/domain remain unchanged. Six further UI gallery sets remain missing.

## Live Obsidian edition

Published from main for owner review: https://rasveda.dev/ and
https://rasveda-labs-obsidian.vercel.app/. PR35 merged as23fd6f5.
See docs/redesign/RELEASE-07.md for live verification and remaining quality gates.
