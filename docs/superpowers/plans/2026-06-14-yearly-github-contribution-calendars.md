# Yearly GitHub Contribution Calendars Implementation Plan

> **Status:** Superseded historical plan. Do not execute unchecked steps from this file. The
> implementation contract is `docs/references/github-contributions-spec.md`; in particular,
> the accepted design does not preserve a static fallback calendar.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Render every active public contribution year for `Brixie71` in a separate stacked calendar container, newest first.

**Architecture:** The server first discovers `contributionYears`, fetches one bounded GraphQL calendar per year, filters inactive years, and caches the combined response for 24 hours. The existing renderer owns yearly container creation and calendar behavior while the fetch module continues to manage only request state.

**Tech Stack:** Node.js 22, Express 4, GitHub GraphQL API, native `fetch`, vanilla ES modules, CSS, Node built-in test runner.

---

### Task 1: Year discovery and yearly server response

**Files:**
- Modify: `test/github-contributions.test.js`
- Modify: `lib/github-contributions.js`

- [ ] Add failing tests requiring a discovery query, newest-first year requests, correct date boundaries, inactive-year filtering, and `{ years: [...] }` normalization.
- [ ] Run `node --test test/github-contributions.test.js` and verify the tests fail on the single-year implementation.
- [ ] Split GraphQL discovery and calendar queries into focused helpers.
- [ ] Fetch each discovered year sequentially, normalize active calendars, and cache the combined result.
- [ ] Run the focused test suite and verify backend tests pass.

### Task 2: Stacked yearly renderer

**Files:**
- Modify: `test/github-contributions.test.js`
- Modify: `public/index.html`
- Modify: `public/js/contributions.js`
- Modify: `public/js/github-contributions.js`

- [ ] Add failing source-contract tests for a yearly-list mount, year articles/headings, year-specific labels, and `result.data.years`.
- [ ] Run the focused tests and verify the current single-calendar contract fails.
- [ ] Preserve the existing static snapshot as fallback markup within the yearly-list mount.
- [ ] Extend the renderer to replace the mount contents with one reusable yearly article per active year.
- [ ] Update the fetch module to pass the yearly array.
- [ ] Run focused and portfolio tests.

### Task 3: Responsive yearly layout

**Files:**
- Modify: `public/css/components.css`
- Modify: `public/css/pages.css`
- Modify: `test/github-contributions.test.js`

- [ ] Add failing style-contract tests for stacked spacing and overflow-safe yearly containers.
- [ ] Add scoped yearly container styles using existing tokens.
- [ ] Preserve horizontal scrolling at mobile widths and reduced-motion behavior.
- [ ] Run focused and portfolio tests.

### Task 4: Verification

**Files:**
- Modify only if verification exposes a feature regression.

- [ ] Run syntax checks for server and browser modules.
- [ ] Run `node --test test/github-contributions.test.js test/portfolio.test.js`.
- [ ] Run `npm test` and record unrelated failures separately.
- [ ] Start Express without a token and verify safe fallback behavior.
- [ ] With an owner-provided token, verify live years, MISS/HIT headers, newest-first order, and no token exposure.
- [ ] Inspect desktop and mobile layouts, keyboard focus, console, and network requests.
- [ ] Run `git diff --check` and inspect the feature diff for unrelated changes or secrets.
