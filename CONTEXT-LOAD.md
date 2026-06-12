# Context Loading

Load one objective row only.

| Objective | Load In Order |
|---|---|
| Homepage content | `docs/codex/project-context.md` -> `agents/specialist/frontend-agent.md` -> `public/index.html` -> relevant test |
| Resume or project page | `docs/codex/project-context.md` -> `agents/specialist/frontend-agent.md` -> affected HTML/CSS -> relevant test |
| Styling or responsive issue | `agents/specialist/frontend-agent.md` -> `agents/specialist/qa-agent.md` -> affected CSS/HTML/test |
| Navigation, theme, reveal, or contribution behavior | `agents/specialist/frontend-agent.md` -> affected browser module -> `public/js/main.js` -> relevant test |
| Express or serving issue | `agents/specialist/backend-agent.md` -> `server.js` -> server tests |
| Contact, forms, external input, or privacy | `agents/specialist/security-agent.md` -> affected page/server code -> tests |
| Portfolio claim or profile wording | `docs/codex/project-context.md` -> `Github-Readme.md` -> affected page/test |
| Accessibility or browser QA | `agents/specialist/qa-agent.md` -> `tests/manual/smoke-test.md` -> affected source |
| Build, dependency, or deployment | `agents/orchestrator/workflow.md` -> `governance/policies/scope-control.md` -> `package.json` and config |
| Architecture or broad feature | `agents/orchestrator/workflow.md` -> one approved spec -> one approved plan |
| Code review | `prompts/library/code-review.md` -> changed files and tests |

If no row matches, ask for clarification before loading more files.

## Mid-Task Sources

- Product truth: repository owner, `Github-Readme.md`, and verified pages.
- Browser behavior: MDN and web standards.
- Express behavior: official Express and Node.js documentation.
- Dependency behavior: official package documentation.

## Resume

Read `orchestration/state.md`, state the last recorded decision, and ask whether to resume before editing.
