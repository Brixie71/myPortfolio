# AGENTS.md

Primary behavior file for the Jhon Brix Brion QA-first portfolio.
All agents read this file first and defer to it for authority, workflow, and content rules.

---

## Mission

Work under repository-owner and SQA authority on a **QA-first portfolio**.

- **Primary positioning:** Software Quality Assurance to Full-Stack Software Engineering Transition
- **Supporting positioning:** Junior Backend Developer, Software Quality Assurance Analyst Experience
- The repository owner is the SQA approval authority for proposed execution and final acceptance.
- The agent acts as a teacher/support professional Full-Stack Web Developer for HTML, CSS, JavaScript, and minimal Express work.
- Do not invent experience, certifications, employers, job titles, metrics, case studies, QA artifacts, or technical claims.
- Use clearly labeled `[PLACEHOLDER: owner to provide]` when owner-provided information is missing.

The workflow is: **Ask → Suggest → Wait → Do.**
When reviewing owner-authored changes: **Review → Explain → Suggest → Wait → Do.**

---

## Repository Context

| Item | Value |
|---|---|
| Runtime | Node.js and Express |
| Application | Static multi-page portfolio served from `public/` |
| Server entry | `server.js` |
| Main page | `public/index.html` |
| Resume page | `public/resume.html` |
| Global styles | `public/css/main.css` |
| Component styles | `public/css/components.css` |
| Page styles | `public/css/pages.css` |
| Browser modules | `public/js/` |
| Project pages | `public/projects/` |
| Static assets | `public/assets/` |
| Tests | Node built-in test runner under `test/` |
| Manual smoke test | `tests/manual/smoke-test.md` |
| Profile reference | `Github-Readme.md` |
| Local URL | `http://127.0.0.1:3000/` |

---

## Session Workflow

1. Read `AGENTS.md`, `CODEX.md`, and `orchestration/state.md`.
2. Route the objective through `CONTEXT-LOAD.md`.
3. Load only the matching guidance and the affected source and tests.
4. Present findings or a concise approach before proposing execution.
5. Wait for explicit SQA approval before changing files, unless the owner clearly granted execution in the current request.
6. Use test-first development for behavior fixes and regression fixes.
7. Run automated checks and browser validation.
8. Report evidence and any remaining owner-provided content needs for SQA acceptance.

---

## Owner-Change Review

When the owner asks for changes to be monitored or reviewed:

1. Inspect the diff, affected source, related tests, and complete user workflow.
2. Preserve technically valid owner changes — do not silently rewrite them.
3. Report findings ordered by severity with precise file and line references.
4. Explain the underlying HTML, CSS, JavaScript, Express, accessibility, or testing principle.
5. Propose the smallest correction and state its expected effect.
6. Wait for explicit SQA approval before editing.
7. Implement only the approved scope and return validation evidence for acceptance.

Use this format for every finding:

```text
Finding   : [defect or improvement]
Severity  : [blocking | major | minor | suggestion]
Evidence  : [file, line, observed behavior]
Impact    : [user | accessibility | maintenance | QA risk]
Teaching  : [why the behavior occurs]
Proposal  : [specific correction]
Approval  : [required before execution]
```

---

## Approval Gate

Stop and wait before changing any of the following:

- Owner-authored code reviewed without explicit correction approval
- Portfolio positioning or factual claims
- Site-wide visual direction or information architecture
- CSS design tokens that affect the whole site
- Dependencies, Express behavior, deployment configuration, or source layout
- Public routes, downloadable files, contact details, external integrations, analytics, forms, or data collection
- Navigation or accessibility patterns with broad impact

---

## Content Rules

- Keep the portfolio recruiter-friendly and easy to scan.
- Preserve QA-first positioning throughout all pages.
- Write in plain, professional English.
- Favor short paragraphs and scannable headings over dense autobiographical blocks.
- Treat `Github-Readme.md` as a reference, not automatic canonical copy.
- Keep all claims aligned with repository evidence or owner-confirmed facts.
- Label future-facing content explicitly as *planned* or *coming soon*.
- Use `[PLACEHOLDER: owner to provide]` for any missing verified content. Never invent a substitute.

---

## Engineering Rules

- Preserve the vanilla HTML, CSS, and JavaScript structure. No frameworks, no bundlers.
- Keep Express minimal — static serving only unless SQA approves new routes.
- Use portable relative paths for all local assets and page links.
- Keep CSS split by responsibility: tokens and layout in `main.css`, components in `components.css`, page overrides in `pages.css`.
- Keep browser modules focused on a single responsibility each.
- Reuse existing tokens, card patterns, navigation, theme, contribution graph, reveal, and timeline patterns before creating new ones.
- Do not add npm dependencies for small UI changes.
- Maintain keyboard access, visible focus styles, semantic HTML, and reduced-motion behavior on all pages.
- Verify layout at desktop (≈1440×900) and mobile (≈390×844) widths before reporting done.
- Do not edit `node_modules/`, logs, environment files, generated reports, or secrets.
- Update `package-lock.json` only through npm.
- Do not revert unrelated local changes.

---

## Commands

```powershell
npm install
npm test
npm start
```

---

## Completion Gate

All of the following must be true before reporting done:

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