# Jhon Brix Brion — QA-First Portfolio

Personal portfolio for **Jhon Brix G. Brion**, a Software Quality Assurance Analyst with
backend development experience. The site leads with QA evidence — test case design,
requirements and workflow validation, API testing, database verification, defect
documentation, and regression testing — and uses development background as supporting context.

- **Primary positioning:** Software Quality Assurance to Full-Stack Software Engineering transition
- **Supporting positioning:** Junior Backend Developer, IoT exposure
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

`npm start` loads an optional root `.env` file. Live GitHub activity needs a token:

1. Copy `.env_sample.txt` to `.env`.
2. Set `GITHUB_TOKEN` to a least-privileged token that can read `Brixie71`'s public contributions.

Without a token the route returns a safe `503` and the page shows its error state. The token is
read only on the server and is never sent to the browser or written to logs.

## Test

```powershell
npm test
```

38 tests cover server behavior, contribution loading states, content provenance, portable
relative paths, heading hierarchy, theme focus handling, responsive layout contracts, and the
repository instruction files.

An optional browser regression test drives a headless Chromium/Edge instance over CDP:

```powershell
node --test tests/browser/theme-sync.cjs
```

Set `BROWSER_PATH` if Edge or Chrome is not at the default Windows location.

## Project Layout

| Path | Contents |
|---|---|
| `public/` | Everything the browser loads |
| `public/index.html` | Homepage: hero, summary, experience, skills, tech exposure, projects, GitHub activity, education, contact |
| `public/resume.html` | Web resume |
| `public/projects/` | Project detail pages plus the QA case-study hub and template |
| `public/css/main.css` | Design tokens, reset, layout scaffolding, breakpoints |
| `public/css/components.css` | Reusable components: cards, buttons, nav, contribution grid, floating theme panel |
| `public/css/pages.css` | Page-specific overrides |
| `public/js/` | ES modules for navigation, section reveals, theme, and contribution rendering |
| `server.js` | Express app, static serving, contributions route |
| `lib/github-contributions.js` | Server-only GraphQL client, response normalization, cache |
| `test/` | Automated tests |
| `tests/` | Manual smoke checklist and the optional CDP browser test |
| `docs/` | Architecture, feature specs, research notes |
| `agents/`, `orchestration/`, `governance/`, `prompts/`, `evals/` | Agent workflow structure |

## Documentation

The repo keeps its operating rules next to the code:

| File | Purpose |
|---|---|
| `AGENTS.md` | Primary behavior file: authority, workflow, content and engineering rules |
| `CODEX.md` | Operating guide: project map, file responsibilities, CSS/JS/HTML rules |
| `CONTEXT-LOAD.md` | Routes a task to the smallest relevant context set |
| `orchestration/state.md` | Latest verified project state and commands |
| `FLOATING-CARD.md` | Reuse guide for the floating theme panel |
| `THEME-SYNC.md` | Reuse guide for synchronized theme switching |
| `Timeline.md` | Reuse guide for the serpentine timeline |
| `docs/references/github-contributions-spec.md` | Approved spec for the live contribution viewer |

## Content Rules

Every public claim is limited to owner-confirmed facts. `Github-Readme.md` is reference material,
not automatic canonical copy — employment history, metrics, certifications, case studies, and QA
artifacts are published only after owner confirmation. Missing verified content is marked
`[PLACEHOLDER: owner to provide]`, and future-facing items are labeled as planned or coming soon.
