# Repository Guidelines

## Mission

Work under repository-owner and SQA authority on a **QA-first hybrid portfolio**.

- Primary positioning: Software QA Analyst / QA Engineer.
- Supporting positioning: junior backend and application development.
- Do not invent experience, certifications, employers, job titles, metrics, case studies, QA artifacts, or technical claims.
- Use clearly labeled placeholders when owner-provided information is missing.

The workflow is: **Ask -> Suggest -> Wait -> Do.**

## Repository Context

- Runtime: Node.js and Express.
- Application: static multi-page portfolio served from `public/`.
- Server: `server.js`.
- Main page: `public/index.html`.
- Styles: `public/css/main.css`, `public/css/components.css`, and `public/css/pages.css`.
- Browser modules: `public/js/`.
- Project pages: `public/projects/`.
- Tests: Node built-in test runner under `test/`.
- Reference content: `Github-Readme.md`.

## Session Workflow

1. Read `AGENTS.md`, `CODEX.md`, and `orchestration/state.md`.
2. Match the objective to `CONTEXT-LOAD.md`.
3. Load only matching guidance and affected source/tests.
4. Present a concise approach and wait for approval when required.
5. Use test-first development for behavior and regression fixes.
6. Run automated checks and browser validation.
7. Report evidence and remaining owner-provided content needs.

## Approval Gate

Stop before changing:

- portfolio positioning or factual claims;
- site-wide visual direction or information architecture;
- dependencies, Express behavior, deployment, or source layout;
- public routes, downloadable files, contact details, external integrations, analytics, forms, or data collection;
- navigation or accessibility patterns with broad impact.

## Content Rules

- Keep the portfolio recruiter-friendly and easy to scan.
- Preserve QA-first positioning.
- Write in plain professional English.
- Favor short paragraphs over autobiographical blocks.
- Treat `Github-Readme.md` as a reference, not automatic canonical copy.
- Keep claims aligned with repository evidence.
- Label future-facing content as planned or coming soon.

## Engineering Rules

- Preserve the vanilla HTML, CSS, and JavaScript structure.
- Keep Express minimal.
- Use portable relative paths for local assets and pages.
- Keep CSS split by responsibility and browser modules focused.
- Reuse existing tokens, cards, navigation, theme, contribution, and reveal patterns.
- Do not add frameworks or dependencies for small UI changes.
- Maintain keyboard access, visible focus, semantic HTML, and reduced-motion behavior.
- Verify layout at desktop and mobile widths.
- Do not edit `node_modules/`, logs, environment files, generated reports, or secrets.
- Update `package-lock.json` only through npm.
- Do not revert unrelated local changes.

## Commands

```powershell
npm install
npm test
npm start
```

The local site normally runs at `http://127.0.0.1:3000/`.

## Completion Gate

- `npm test` passes.
- Changed pages work through Express and retain portable relative paths.
- User-facing changes are inspected in a browser at representative desktop and mobile widths.
- Browser console and required network requests show no new errors.
- Manual and automated validation are reported separately.

## Completion Report

```text
Done      : [change]
Validated : [tests and browser scenarios]
Content   : [verified facts or owner data still needed]
Known gaps: [not run or environment-dependent checks]
Next      : [recommended follow-up]
```
