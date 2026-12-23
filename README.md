# Jhon Brix Brion — Full-Stack Web Developer & Manual Software Tester Portfolio

Personal portfolio for **Jhon Brix G. Brion**, a Full-Stack Web Developer and Manual Software
Tester. The site pairs full-stack build work (Laravel, ReactJS, Node.js, PHP, PostgreSQL, MySQL,
Redis, Docker, and Podman) with manual QA practice — test case design, requirement review,
defect reporting, regression checks, and system documentation.

- **Primary positioning:** Full-Stack Web Developer · Manual Software Tester
- **Location:** Central Luzon, Philippines

---

## Stack

- Vanilla HTML, CSS, and JavaScript — no framework, no bundler, no build step
- Node.js + Express 4 serving `public/` as the document root
- One server route: `GET /api/github/contributions`, a GitHub GraphQL proxy with a 24-hour cache
- Node's built-in test runner (`node --test`)

## Run Locally

```powershell
npm install
npm start
```

Then open <http://127.0.0.1:3000/>.

`npm start` loads an optional root `.env` file. The GitHub contributions proxy route needs a token:

1. Copy `.env_sample.txt` to `.env`.
2. Set `GITHUB_TOKEN` to a least-privileged token that can read `Brixie71`'s public contributions.

Without a token the route returns a safe `503`. The token is read only on the server and is never
sent to the browser or written to logs.

## Test

```powershell
npm test
```

59 tests cover server behavior, contribution loading states, content provenance, portable
relative paths, heading hierarchy, theme focus handling, responsive layout contracts, the
repository instruction files, content guards against health disclosures, placeholder copy,
encoding mojibake, and punctuation errors, the Full-Stack / Manual Tester positioning, local
technology logo assets, selected GitHub projects, and the Tactical HUD design (Night Ops /
Daylight Ops token systems), page-wide 3D pointer
tracking, sharp reveal motion, particle, hero-scene, card-interaction, and
reduced-motion contracts.

An optional browser regression test drives a headless Chromium/Edge instance over CDP:

```powershell
node --test tests/browser/theme-sync.cjs
```

Set `BROWSER_PATH` if Edge or Chrome is not at the default Windows location.

## Project Layout

| Path | Contents |
|---|---|
| `public/` | Everything the browser loads |
| `public/index.html` | Homepage: hero, profile, experience, skills, projects, education, contact |
| `public/assets/files/jhon-brix-brion-resume.pdf` | Resume PDF opened in a new tab from hero/contact links |
| `public/projects/` | Project detail pages |
| `public/css/main.css` | Night Ops / Daylight Ops tokens with 8 accent colors (Red default, Blue, Yellow, Teal, Green, Violet, Indigo, Pink), smoke backdrop with dot grid, tactical header, HUD furniture (crosshair, viewport corners), scroll progress, reveal system, theme panel, breakpoints |
| `public/assets/logos/` | Self-hosted SVG technology logos for the marquee and skill tiles |
| `public/css/components.css` | Tactical bracketed cards, clipped mono buttons, skill chips and logo tiles, animated project covers, marquee, education connectors |
| `public/css/pages.css` | Page-specific layouts and hero motion layers (grid floor, spotlight, portrait halo, particle canvas) |
| `public/js/` | ES modules for navigation, section reveals, theme and accent controls, motion, tactical HUD (crosshair/keys), and particle constellation |
| `server.js` | Express app, static serving, contributions route |
| `lib/github-contributions.js` | Server-only GraphQL client, response normalization, cache |

## Content Rules

Every public claim is limited to owner-confirmed facts. Employment history, metrics, certifications,
case studies, and QA artifacts are published only after owner confirmation. Missing verified content
is marked `[PLACEHOLDER: owner to provide]`, and future-facing items are labeled as planned or coming
soon.
