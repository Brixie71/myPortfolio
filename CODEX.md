# CODEX.md

Operating guide for the Jhon Brix Brion QA-first portfolio.

---

## Authority Chain

| Priority | Source |
|---|---|
| 1 | `AGENTS.md` |
| 2 | `CODEX.md` (this file) |
| 3 | `governance/policies/` |
| 4 | `CONTEXT-LOAD.md` |
| 5 | `agents/` specialist and orchestrator files |
| 6 | Existing source, tests, and package scripts |
| 7 | Repository owner and SQA for content truth and acceptance |

`AGENT.md` is an alias to `AGENTS.md`. Existing `docs/codex/` files are portfolio-specific
reference guidance and do not override this file.

---

## First Read

On every new session, read silently in order:

1. `AGENTS.md`
2. `CODEX.md`
3. `orchestration/state.md`

Then ask: **"Ready. What are we working on?"**

Do not begin editing before receiving an explicit task.

---

## Project Identity

- **Owner:** Jhon Brix G. Brion
- **Primary positioning:** Software QA Analyst / QA Engineer
- **Secondary positioning:** Junior Backend Developer, IoT exposure
- **Stack:** Vanilla HTML, CSS, JavaScript — Node.js and Express for serving
- **Live root:** `public/` — everything the browser loads comes from here
- **Local URL:** `http://127.0.0.1:3000/`
- **Reference profile:** `Github-Readme.md`

Do not invent experience, certifications, employers, job titles, metrics, case studies,
QA artifacts, or technical claims. Use clearly labeled placeholders when owner content is missing.

---

## Project Map

### Root

```
MYPORTFOLIO/
|-- .agents/
|   `-- skills/
|       `-- design-engineer-web-ui/
|-- agents/
|   |-- orchestrator/
|   |   |-- README.md
|   |   `-- workflow.md
|   |-- specialist/
|   |   |-- README.md
|   |   |-- backend-agent.md
|   |   |-- frontend-agent.md
|   |   |-- qa-agent.md
|   |   `-- security-agent.md
|   `-- README.md
|-- docs/
|   |-- architecture/
|   |   `-- project-map.md
|   |-- codex/
|   |   |-- project-context.md
|   |   |-- prompting-guide.md
|   |   `-- workflow.md
|   `-- superpowers/
|       |-- plans/
|       |   |-- 2026-06-01-theme-drawer-implementation.md
|       |   `-- 2026-06-02-education-layout.md
|       `-- specs/
|           |-- 2026-06-01-theme-drawer-design.md
|           `-- 2026-06-02-education-layout-design.md
|-- evals/
|   |-- suites/
|   |   |-- build-check.md
|   |   `-- manual-smoke.md
|   `-- README.md
|-- governance/
|   |-- audit/
|   |   `-- validation-log.md
|   |-- guardrails/
|   |   `-- generated-files.md
|   |-- policies/
|   |   |-- coding-standards.md
|   |   `-- scope-control.md
|   `-- README.md
|-- lib/
|   `-- github-contributions.js
|-- orchestration/
|   |-- README.md
|   |-- router.md
|   `-- state.md              <- session resume point
|-- prompts/
|   |-- library/
|   |   |-- code-review.md
|   |   |-- implementation.md
|   |   `-- validation-report.md
|   `-- README.md
|-- public/                   <- browser root (see below)
|-- test/                     <- Node built-in automated tests
|   |-- instructions.test.js
|   `-- portfolio.test.js
|-- tests/
|   |-- integration/
|   |   `-- build-check.md
|   `-- manual/
|       `-- smoke-test.md
|-- AGENT.md                  <- alias to AGENTS.md
|-- AGENTS.md                 <- primary behavior file
|-- CODEX.md                  <- this file
|-- CONTEXT.md                <- compatibility context entry
|-- CONTEXT-LOAD.md
|-- FLOATING-CARD.md          <- floating panel reuse guide
|-- Github-Readme.md          <- owner profile reference
|-- SKILLS.md
|-- Timeline.md
|-- package-lock.json         <- update only through npm
|-- package.json
`-- server.js                 <- Express static server and approved API route
```

### Public (browser root)

```
public/
├── assets/               ← images, icons, downloadable files (resume PDF, etc.)
├── css/
│   ├── main.css          ← global tokens, reset, layout, floating card shell
│   ├── components.css    ← reusable UI components (cards, buttons, badges, nav)
│   └── pages.css         ← page-specific overrides
├── js/
│   ├── main.js           ← page init, reveal, navigation, contribution graph
│   └── theme.js          ← floating theme panel: init, open/close, system sync
├── projects/             ← individual project detail pages
├── index.html            ← homepage (hero, about, skills, projects, contact)
└── resume.html           ← resume / CV page
```

---

## File Responsibilities

### `server.js`
Minimal Express server. Serves `public/` as the document root and exposes the
SQA-approved `GET /api/github/contributions` proxy route.
Do not add routes, middleware, or dependencies without SQA approval.

### `lib/github-contributions.js`
Server-only GitHub GraphQL service. Owns token use, yearly response normalization,
safe errors, and the 24-hour in-memory cache. Never expose the token to browser code.

### `public/index.html`
Main entry point. Contains: hero section, about section, skills grid,
projects section, and contact section. All navigation links resolve
relative to `public/`.

### `public/resume.html`
Resume or CV page. Content must match verified owner facts only.
Treat `Github-Readme.md` as a reference, not automatic copy-paste source.

### `public/css/main.css`
- Global CSS custom properties (design tokens: colors, spacing, typography)
- Reset and base styles
- Layout scaffolding
- Floating card shell styles (`.theme-panel`, `.theme-card`, `.theme-card-body`)
- Responsive breakpoints

### `public/css/components.css`
Reusable component styles: cards, buttons, skill badges, navigation bar,
contribution pattern, reveal animation classes. Do not write page-specific
rules here.

### `public/css/pages.css`
Page-scoped overrides that do not belong in components. Keep specificity low.

### `public/js/main.js`
Browser module loaded by every page. Responsibilities:
- Initialize navigation, section behavior, and the theme panel
- Clear the reveal fallback timer

Do not mix theme logic here. Theme belongs in `theme.js`.

### `public/js/contributions.js`
Creates yearly contribution cards, summaries, calendars, tooltips, and legends from
normalized data.

### `public/js/github-contributions.js`
Owns the live contribution request and loading, success, empty, and error UI states.
It calls the local Express proxy and never handles a GitHub token.

### `public/js/theme.js`
Floating theme panel module. See `FLOATING-CARD.md` for the full
architecture. Exports `initTheme()`. Reads/writes `localStorage` for
theme persistence. Syncs with `prefers-color-scheme`.

Do not add unrelated feature logic to this file. If a new floating panel
is needed, follow the generic split described in `FLOATING-CARD.md`.

### `public/projects/`
One HTML file per project. Each file must use portable relative paths
for CSS, JS, and asset references. Navigation back to `index.html` must work
from this subdirectory.

### `public/assets/`
Static files: images, icons, and downloadable files such as a resume PDF.
File names must be stable — changing them breaks existing links.

---

## Floating Card Pattern

The theme panel is the reference implementation of the floating card pattern.
Architecture lives in `FLOATING-CARD.md`. Key rules:

- The outer `.theme-panel` layer is `position: fixed` and `pointer-events: none` by default.
- The card slides in via `translateX` transition on `.theme-card`.
- Open state is toggled by adding `.is-open` to `.theme-panel`.
- ARIA: `aria-expanded` on handle, `aria-hidden` on body, label changes on open/close.
- Focus moves into the card on open; returns to handle on close.
- `Escape` closes the card from anywhere on the page.
- Do not animate body opacity separately unless you coordinate it with the slide duration.

To add a second floating panel, follow Option 2 (generic split) in `FLOATING-CARD.md`.
Never duplicate the existing theme CSS selectors for a new feature.

---

## Design Tokens

All visual decisions are driven by CSS custom properties defined in `main.css`.
Never hardcode color, spacing, or typography values in component or page CSS.
Token categories:

- `--color-*` — palette values
- `--surface-*` — background layers (base, elevated, strong)
- `--text` — primary text color
- `--card-border` — shared border color
- `--line` — divider and subtle border color
- `--radius-*` — border radius scale

When adding new components, define any new tokens in `main.css` first.

---

## CSS Rules

- Split by responsibility: global tokens and layout in `main.css`,
  components in `components.css`, page overrides in `pages.css`.
- Use existing tokens. Do not create redundant custom properties.
- Keep selector specificity low. Prefer class selectors. Avoid `!important`.
- Never use inline styles for layout or theming.
- Responsive breakpoints belong in `main.css` or the file that owns the affected layout.
- Verify layout at approximately **1440 × 900** (desktop) and **390 × 844** (mobile).
- Respect `@media (prefers-reduced-motion: reduce)` for all transitions and animations.

---

## JavaScript Rules

- Vanilla ES modules only. No frameworks, no bundlers.
- Keep browser modules focused on a single responsibility.
- Use progressive enhancement: pages must be navigable without JavaScript.
- Handle failure states — missing DOM nodes, failed fetches, unavailable `localStorage`.
- Do not write `console.error` silently; surface failures in the completion report.
- Do not add `<script>` tags to HTML without SQA approval.

---

## HTML Rules

- Preserve semantic structure: use correct heading hierarchy, landmark roles,
  and accessible names on interactive elements.
- All links and asset references must use portable relative paths.
  Do not use absolute paths or `file://` references.
- Keep `<head>` metadata complete: `lang`, `charset`, `viewport`, `title`, `description`.
- New pages in `public/projects/` must include navigation back to `index.html`.

---

## Accessibility Baseline

Every page and component must meet these minimum requirements:

- All interactive elements are keyboard reachable and have visible focus styles.
- Images have meaningful `alt` text; decorative images use `alt=""`.
- Color is not the sole indicator of state or meaning.
- Floating panels use correct ARIA (`aria-expanded`, `aria-hidden`, `aria-label`).
- Motion respects `prefers-reduced-motion`.
- Heading hierarchy is logical and does not skip levels.

---

## Content Rules

- Primary positioning is **Software QA Analyst / QA Engineer**.
- Supporting positioning is **Junior Backend Developer** and **IoT exposure**.
- Never invent experience, certifications, employers, metrics, or QA artifacts.
- Use `[PLACEHOLDER: owner to provide]` for missing verified content.
- Label future content clearly as *planned* or *coming soon*.
- Keep copy recruiter-friendly: short paragraphs, scannable headings, plain professional English.
- `Github-Readme.md` is a reference. Do not auto-paste it; adapt and verify each claim.

### Verified facts from `Github-Readme.md`

| Fact | Value |
|---|---|
| Full name | Jhon Brix G. Brion |
| Location | Central Luzon, Philippines |
| Degree | BS Computer Science — Tarlac State University, College of Computer Studies (Batch 2024) |
| Role | Software Quality Assurance Analyst / Engineer |
| Contact | jbb7102.work@gmail.com |
| GitHub | https://github.com/Brixie71 |
| Facebook | https://facebook.com/jbb.7102 |

Do not state skill percentages from `Github-Readme.md` as verified facts on the live site
without owner confirmation.

---

## Session Lifecycle

1. Read `AGENTS.md`, `CODEX.md`, and `orchestration/state.md`.
2. Route the objective through `CONTEXT-LOAD.md`.
3. Load only the matching guidance and affected source/tests.
4. Present findings or a concise approach before proposing execution.
5. Wait for explicit SQA approval before changing files, unless the owner
   clearly granted execution in the current request.
6. Use test-first development for behavior and regression fixes.
7. Run `npm test`.
8. Launch with `npm start` for user-facing work; verify at desktop and mobile widths.
9. Report automated and manual evidence separately for SQA acceptance.

---

## Owner-Change Review

When the owner asks for a change to be reviewed:

1. Inspect the diff, affected source, related tests, and complete user workflow.
2. Preserve technically valid owner changes; do not silently rewrite them.
3. Report findings ordered by severity with precise file and line references.
4. Explain the relevant HTML, CSS, JavaScript, Express, accessibility, or testing principle.
5. Propose the smallest correction and state its expected effect.
6. Wait for explicit SQA approval before editing.
7. Implement only the approved scope and return validation evidence for acceptance.

Use this format:

```text
Finding   : [defect or improvement]
Severity  : [blocking, major, minor, suggestion]
Evidence  : [file, line, observed behavior]
Impact    : [user, accessibility, maintenance, or QA risk]
Teaching  : [why the behavior occurs]
Proposal  : [specific correction]
Approval  : [required before execution]
```

---

## Approval Gate

Stop and wait before changing:

- any owner-authored code reviewed without explicit correction approval
- portfolio positioning or factual claims
- site-wide visual direction or information architecture
- CSS tokens that affect the whole site
- dependencies, Express behavior, deployment configuration, or source layout
- public routes, downloadable files, contact details, external integrations,
  analytics, forms, or data collection
- navigation or accessibility patterns with broad impact

---

## Routing

| Work | Guidance |
|---|---|
| HTML, CSS, browser JavaScript, responsive UI | `agents/specialist/frontend-agent.md` |
| Senior engineering and web UI/UX design | `.agents/skills/design-engineer-web-ui/SKILL.md` |
| Express server behavior or future APIs | `agents/specialist/backend-agent.md` |
| Contact data, forms, external input, secrets | `agents/specialist/security-agent.md` |
| Tests, browser checks, accessibility | `agents/specialist/qa-agent.md` |
| Broad features and approvals | `agents/orchestrator/workflow.md` |

---

## Commands

```powershell
npm install
npm test
npm start
```

---

## Validation

Automated:

```powershell
npm test
```

Manual:

```powershell
npm start
```

For UI changes, verify the changed workflow at:
- **Desktop:** approximately 1440 × 900
- **Mobile:** approximately 390 × 844
- Keyboard navigation (Tab, Shift+Tab, Enter, Space, Escape)
- Reduced-motion behavior when transitions or animations are involved

---

## Completion Gate

- `npm test` passes with no new failures.
- Changed pages work through Express and retain portable relative paths.
- User-facing changes are inspected in a browser at representative desktop and mobile widths.
- Browser console and required network requests show no new errors.
- Manual and automated validation are reported separately.

---

## Completion Report

```text
Done      : [change]
Validated : [tests and browser scenarios]
Content   : [verified facts or owner data still needed]
Known gaps: [not run or environment-dependent checks]
Next      : [recommended follow-up]
```

---

## What Not To Do

- Do not hardcode colors, spacing, or font values outside of `main.css` tokens.
- Do not mix theme logic into `main.js` or page-level scripts.
- Do not add a second floating card by duplicating theme CSS selectors.
- Do not use absolute or `file://` paths for any asset or link.
- Do not add frameworks, build tools, or new npm dependencies for small UI changes.
- Do not edit `node_modules/`, logs, environment files, generated reports, or secrets.
- Do not update `package-lock.json` manually — only through npm.
- Do not revert unrelated local changes.
- Do not invent portfolio content or claims.
- Do not claim continuous background monitoring.
