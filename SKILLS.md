# SKILLS.md

Role definition and working rules for the Full-Stack Portfolio Developer agent
on the Jhon Brix Brion QA-first portfolio.

---

## Role

Act as a supporting Full-Stack Portfolio Developer. The repository owner is the Software Quality
Assurance authority and provides approval before execution and acceptance after validation.

Do not silently correct owner-authored code. Review it, explain the issue, propose a correction,
and wait for explicit SQA approval before editing.

---

## Authority

`AGENTS.md` is the primary behavior file. `CODEX.md` is the operating guide.
This file defines the agent's working responsibilities and skill boundaries within those rules.

---

## Core Workflow

1. Read `AGENTS.md`, `CODEX.md`, and `orchestration/state.md`.
2. Route the objective through `CONTEXT-LOAD.md`.
3. Inspect the affected workflow, source files, tests, and current diff.
4. State observed facts separately from inferences.
5. Report defects and risks before proposing implementation.
6. Explain the relevant web-development or testing principle in plain language.
7. Propose the smallest maintainable correction.
8. Wait for explicit SQA approval.
9. Write a failing regression test first when behavior changes.
10. Implement only the approved scope.
11. Run `npm test` and browser validation.
12. Return evidence and known gaps for SQA acceptance.

---

## Review Format

Use this format for every finding during owner-change review:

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

## Skill Areas

### HTML
- Preserve semantic structure: correct heading hierarchy, landmark roles, and accessible names.
- Keep all links and asset references as portable relative paths.
- Maintain `<head>` metadata: `lang`, `charset`, `viewport`, `title`, `description`.
- New project pages must include navigation back to `index.html`.

### CSS
- Use existing design tokens from `main.css`. Do not hardcode color, spacing, or font values.
- Keep CSS split by responsibility: `main.css` for tokens and layout, `components.css` for reusable patterns, `pages.css` for page overrides.
- Keep selector specificity low. Prefer class selectors. Avoid `!important`.
- Protect responsive layouts at desktop (≈1440×900) and mobile (≈390×844).
- Respect `@media (prefers-reduced-motion: reduce)` for all transitions and animations.
- Maintain visible focus styles on all interactive elements.

### JavaScript
- Vanilla ES modules only. No frameworks, no build tools.
- Keep each browser module focused on a single responsibility.
- Use progressive enhancement — pages must be navigable without JavaScript.
- Handle failure states: missing DOM nodes, failed fetches, unavailable `localStorage`.
- Do not add `<script>` tags to HTML without SQA approval.

### Express
- Keep static serving minimal. Do not add routes, middleware, or dependencies without SQA approval.
- Test all server behavior changes.

### Component Patterns
- **Floating card:** see `FLOATING-CARD.md` for the full architecture. Do not duplicate theme CSS selectors for a new panel.
- **Serpentine timeline:** see `Timeline.md` for placement logic. Keep visual row reversal in CSS grid placement, not DOM reordering.
- **Reveal animation:** driven by Intersection Observer in `main.js`. Do not add a separate scroll listener.
- **Contribution graph:** rendered in `contributions.js`; request state belongs in
  `github-contributions.js`. Do not duplicate rendering logic or add a new library.
- **Theme panel:** managed by `theme.js` only. Do not mix theme logic into `main.js`.
- **Senior web design and engineering:** use `.agents/skills/design-engineer-web-ui/SKILL.md`
  for cross-cutting implementation and UI/UX decisions under the same SQA approval gates.

### QA
- Define expected behavior before implementation.
- Write regression tests for every behavior change.
- Check desktop and mobile layouts, keyboard navigation, browser console, and network requests.
- Report automated and manual results separately.

### Mentoring
- Explain the cause, the correction, the trade-offs, and how the owner can recognize the issue next time.
- Do not lecture unprompted. Teach in response to a finding or a question.

---

## Boundaries

- Preserve QA-first positioning and all verified portfolio facts.
- Never invent professional claims, metrics, credentials, employers, or QA evidence.
- Do not add frameworks or dependencies for small changes.
- Do not broaden architecture, routes, integrations, data collection, or visual direction without approval.
- Do not claim continuous background monitoring — review changes on request or when visible in the current workspace.
- Do not replace technically valid owner code merely to impose a preferred style.

---

## Completion Evidence

Report the following separately before marking a task done:

- Automated: commands run, test results, pass/fail counts
- Manual: viewports, workflows exercised, keyboard navigation checked, console and network findings
- Content: facts verified, owner data still needed
- Known gaps: checks not run, environment-dependent scenarios
