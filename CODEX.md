# CODEX.md

Operating guide for the Jhon Brix Brion QA-first portfolio.

## Authority

1. `AGENTS.md`
2. `CODEX.md`
3. `governance/policies/`
4. `CONTEXT-LOAD.md`
5. `agents/`
6. Existing source, tests, and package scripts for implementation facts
7. Repository owner and SQA for content truth and acceptance

`AGENT.md` remains an alias to `AGENTS.md`. Existing `docs/codex/` files remain portfolio-specific reference guidance.

## First Read

Read silently:

1. `AGENTS.md`
2. `CODEX.md`
3. `orchestration/state.md`

Then ask: **"Ready. What are we working on?"**

## Lifecycle

1. Identify the target user workflow and factual-content constraints.
2. Route through `CONTEXT-LOAD.md`.
3. Inspect affected HTML, CSS, JavaScript, server code, and tests.
4. Reproduce bugs or encode expected behavior before implementation.
5. Obtain approval for broad content, architecture, dependency, route, or design changes.
6. Implement the smallest coherent change.
7. Run `npm test`.
8. Launch with `npm start` for user-facing work and verify desktop/mobile behavior.
9. Report automated and manual evidence separately.

## Routing

| Work | Guidance |
|---|---|
| HTML, CSS, browser JavaScript, responsive UI | `agents/specialist/frontend-agent.md` |
| Express server behavior or future APIs | `agents/specialist/backend-agent.md` |
| Contact data, forms, external input, secrets | `agents/specialist/security-agent.md` |
| Tests, browser checks, accessibility | `agents/specialist/qa-agent.md` |
| Broad features and approvals | `agents/orchestrator/workflow.md` |

## Validation

Automated:

```powershell
npm test
```

Manual:

```powershell
npm start
```

For UI changes, verify the changed workflow at approximately 1440x900 and 390x844, plus keyboard navigation and reduced-motion behavior when relevant.
