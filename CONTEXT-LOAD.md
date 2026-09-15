# CONTEXT-LOAD.md

Routing table for session objectives. Load one row only — the first row that matches the current task.
Do not load files from other rows unless a task explicitly spans multiple objectives.

---

## Routing Table

| Objective | Load in order |
|---|---|
| Homepage content or layout | `docs/codex/project-context.md` → `agents/specialist/frontend-agent.md` → `public/index.html` → relevant CSS → relevant test |
| Resume or CV page | `docs/codex/project-context.md` → `agents/specialist/frontend-agent.md` → `public/resume.html` → relevant CSS → relevant test |
| Project detail page | `docs/codex/project-context.md` → `agents/specialist/frontend-agent.md` → affected `public/projects/*.html` → relevant CSS → relevant test |
| Styling or responsive issue | `agents/specialist/frontend-agent.md` → `agents/specialist/qa-agent.md` → affected CSS → affected HTML → relevant test |
| Navigation, theme panel, reveal, or contribution behavior | `agents/specialist/frontend-agent.md` → affected module (`navigation.js`, `sections.js`, `theme.js`, `contributions.js`, or `github-contributions.js`) → relevant test |
| Timeline or Education section | `Timeline.md` → `agents/specialist/frontend-agent.md` → `public/index.html` → `public/css/pages.css` → `public/css/components.css` → `public/js/sections.js` → relevant test |
| Floating card or theme panel | `FLOATING-CARD.md` → `agents/specialist/frontend-agent.md` → `public/js/theme.js` → `public/css/main.css` → relevant test |
| Express, GitHub proxy, or serving issue | `agents/specialist/backend-agent.md` → `server.js` → `lib/github-contributions.js` when applicable → server tests |
| Senior engineering and web UI/UX design | `.agents/skills/design-engineer-web-ui/SKILL.md` → relevant specialist guidance → affected source → relevant test |
| Contact data, forms, external input, or privacy | `agents/specialist/security-agent.md` → affected page → affected server code → tests |
| Portfolio claim, profile wording, or bio copy | `docs/codex/project-context.md` → `Github-Readme.md` → affected page → relevant test |
| Accessibility or browser QA | `agents/specialist/qa-agent.md` → `tests/manual/smoke-test.md` → affected source |
| Build, dependency, or deployment | `agents/orchestrator/workflow.md` → `governance/policies/scope-control.md` → `package.json` and config |
| Architecture or broad new feature | `agents/orchestrator/workflow.md` → one approved spec → one approved plan |
| Code review of owner changes | `prompts/library/code-review.md` → changed files → related tests |

If no row matches, ask for clarification before loading additional files.

---

## Mid-Task Sources

| Need | Source |
|---|---|
| Portfolio content truth | Repository owner, `Github-Readme.md`, and verified live pages |
| Browser behavior | MDN Web Docs and web standards |
| Express behavior | Official Express and Node.js documentation |
| npm package behavior | Official package documentation |
| Accessibility rules | WCAG 2.1 AA and ARIA Authoring Practices Guide |

---

## Session Resume

Before resuming an interrupted session:

1. Read `orchestration/state.md`.
2. State the last recorded decision aloud.
3. Ask whether to resume or restart before editing any file.
