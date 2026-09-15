# GitHub Contributions Live Viewer Implementation Plan

> **Status:** Superseded historical plan. Do not execute this plan. The accepted behavior is
> documented in `docs/references/github-contributions-spec.md`; the static fallback described
> below was removed by the approved yearly-calendar design.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an on-demand, server-proxied public GitHub contribution calendar for `Brixie71` with a 24-hour cache and static fallback.

**Architecture:** A focused CommonJS service queries and normalizes GitHub GraphQL data while `server.js` exposes the GET route. The existing browser renderer accepts either its static snapshot or normalized live data, and a new browser module manages only fetch and accessible UI status.

**Tech Stack:** Node.js 22, Express 4, native `fetch`, vanilla ES modules, CSS, Node built-in test runner.

---

### Task 1: GitHub contribution service and route

**Files:**
- Create: `lib/github-contributions.js`
- Create: `test/github-contributions.test.js`
- Modify: `server.js`

- [x] Write failing tests for missing token, normalized GraphQL success, 24-hour cache HIT, stale fallback, and safe upstream errors.
- [x] Run `node --test test/github-contributions.test.js` and confirm failures are caused by the missing service and route.
- [x] Implement an injectable GitHub fetch service, 24-hour in-memory cache, safe error codes, and `GET /api/github/contributions`.
- [x] Run `node --test test/github-contributions.test.js` and confirm all route and service tests pass.

### Task 2: Reusable static/live calendar renderer

**Files:**
- Modify: `public/js/contributions.js`
- Modify: `test/github-contributions.test.js`

- [x] Write failing source-contract tests for an optional normalized live-data input and contribution-level mapping.
- [x] Run the focused test and confirm the renderer contract is absent.
- [x] Extend `initContributionCalendar(data)` to normalize live weeks into the existing day model while preserving the static default.
- [x] Run the focused test and existing portfolio tests.

### Task 3: Accessible live-fetch controls

**Files:**
- Create: `public/js/github-contributions.js`
- Modify: `public/index.html`
- Modify: `public/css/components.css`
- Modify: `public/css/pages.css`
- Modify: `test/github-contributions.test.js`

- [x] Write failing source and markup tests for the button, live region, loading state, fetch endpoint, success rendering, and static fallback.
- [x] Run the focused test and confirm the controls/module are absent.
- [x] Add the entry-point markup and module script without modifying `main.js`.
- [x] Implement fetch orchestration, safe messages, disabled state, and dismissible three-second success toast.
- [x] Add responsive component/page styles using existing tokens and reduced-motion rules.
- [x] Run the focused test and existing portfolio tests.

### Task 4: Verification

**Files:**
- Modify only if validation exposes a feature regression.

- [x] Run `npm test` (33/34 pass; unrelated instruction-arrow assertion remains).
- [x] Start Express with no token and verify the endpoint returns a safe structured error while the static calendar remains usable.
- [ ] Run the application with an externally supplied token when available and verify MISS/HIT behavior without exposing the token.
- [ ] Inspect the homepage at approximately 1440x900 and 390x844, including keyboard focus, loading/error states, console, and network requests.
- [x] Review `git diff` to confirm no token, `.env`, unrelated rewrite, or package-script change was introduced.
