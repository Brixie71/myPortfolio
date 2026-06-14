# Feature Spec: GitHub Contributions Live Viewer

**Document type:** CODEX Feature Specification
**Status:** Awaiting SQA Approval before implementation
**Scope:** GitHub Contributions section — `public/index.html`, `public/js/`, `public/css/`, `server.js`

---

## Codex Review — Findings Applied

The following blocking and major findings from the Codex QA review have been resolved in this
revision. Do not revert to any prior version of this spec.

| Finding | Severity | Resolution |
|---|---|---|
| Fake credential collection — credential modal asked visitors for GitHub credentials never actually used | Blocking | Modal removed. Replaced with a single **"Load Live GitHub Activity"** button. See updated User-Facing Flow. |
| PAT scope not established — `read:user` does not guarantee private contribution access | Major | Fixed scope claim removed. Token permissions depend on PAT type and are verified with the approved public-contributions query. Private contribution access remains optional. See Token Permissions section. |
| `.env` loading incorrectly described — `process.env` does not auto-load `.env` files | Major | Token storage section rewritten. `.env` loading via startup option documented. See Token Storage section. |
| Contribution renderer would be duplicated — `contributions.js` already renders the calendar | Major | New module handles fetch and UI status only. Existing `contributions.js` renderer extended to accept live data. See Architecture section. |
| `RESEARCH.md` corrections needed — wrong path, wrong label, missing GitHub sources | Minor | Addressed in the RESEARCH.md update delivered alongside this spec. |

---

## Overview

Upgrade the existing GitHub Contributions section to support live, on-demand retrieval
of the owner's contribution graph using the GitHub GraphQL API.

The current section renders from a static snapshot.
This feature adds a **"Load Live GitHub Activity"** button that fetches fresh data from GitHub
through a server-side Express proxy, caches the response for 24 hours, and passes the result
to the existing `contributions.js` renderer.

The static snapshot remains visible as the default state and as a fallback when GitHub is unavailable.

---

## Implementation Approach

Use the **GitHub GraphQL API v4** with **Personal Access Token (PAT)** authentication.

The owner's PAT is stored as a server-side environment variable (`GITHUB_TOKEN`).
The browser never sees, handles, or transmits the token.
Visitors are not logging into GitHub — they are triggering a server-side fetch of the owner's public contribution data.

The server proxies the GraphQL request, caches the response for 24 hours, and returns
normalized contribution data to the browser. The existing `contributions.js` renderer
consumes that data directly.

Why this approach:
- GitHub GraphQL requires authentication — calling it from the browser would expose the token.
- The server proxy hides credentials and controls errors, caching, and rate limits.
- The existing custom calendar UI remains unchanged.
- The static fallback prevents an empty section during API failures.
- No additional npm dependency is required — Node.js 18+ includes native `fetch`.

---

## Token Permissions

Do not prescribe a universal OAuth scope for this feature.
GitHub token permissions depend on whether the owner creates a fine-grained PAT or a classic PAT
and on the resources requested by the GraphQL query.

For this feature, create the least-privileged token that supports GitHub GraphQL access and
the approved public-contributions query for `Brixie71`. Verify the selected token by running
that query before browser integration. If GitHub reports missing permissions, review the
reported requirement rather than granting unrelated broad access.

Private repository contributions are not guaranteed by the public-data configuration.
They require additional repository access which broadens the token's permissions.
Document private-contribution access as a future optional enhancement, requiring a separate
approved spec and a new token with the appropriate scopes.

Do not request or assume broader scopes without explicit SQA approval.

---

## Token Storage

`process.env.GITHUB_TOKEN` reads from the process environment only.
Node.js does not automatically load `.env` files — the variable must be injected
before the server process starts.

**Two approved options:**

**Option A — `--env-file` flag (Node.js 20.6+, no extra dependency):**
```powershell
node --env-file=.env server.js
```
Update the `npm start` script in `package.json` accordingly.
Requires SQA approval before changing `npm start`.

**Option B — Set the variable in the deployment platform or shell directly:**
```powershell
$env:GITHUB_TOKEN="your_token_here"; node server.js   # Windows PowerShell
GITHUB_TOKEN="your_token_here" node server.js          # macOS / Linux
```
No change to `package.json` required.

**Rules for both options:**
- Add `.env` to `.gitignore` before any other work on this feature — it must never be committed.
- Codex cannot create the `.env` file or write the token value. The owner must do this.
- If `GITHUB_TOKEN` is missing at runtime, the endpoint returns a structured error immediately
  and does not attempt a GitHub API call.

---

## User-Facing Flow

### Step 1 — Section Entry Point

The GitHub Contributions section displays the static snapshot on page load.

Below the section heading, show:

- A centered, italic prompt in quotes:
  *"Want to see my GitHub Contributions?"*
- A button below the quote labeled **"Load Live GitHub Activity"**

The existing calendar DOM remains visible and functional at all times.
It initially renders the static snapshot dataset.
The button is the only entry point into the live fetch flow.

### Step 2 — Loading State

When the user clicks **"Load Live GitHub Activity"**:

1. The button becomes disabled and its label changes to *"Loading…"*
2. A loading indicator appears below the button or overlays the contributions section at 80% opacity.
3. A status label reads: *"Fetching GitHub activity…"*
4. The `GET /api/github/contributions` request is sent to the Express proxy.

There is no modal. There are no credential fields. Visitors do not interact with any authentication UI.

### Step 3 — Success State

On a successful response:

1. The loading indicator is removed.
2. The button label returns to **"Load Live GitHub Activity"** and is re-enabled.
3. A confirmation toast appears:
   *"GitHub activity loaded successfully!"*
   The toast auto-dismisses after 3 seconds or on user click.
4. The existing `contributions.js` renderer is called with the live normalized data,
   updating the existing calendar DOM from the static dataset to the live dataset.

### Step 4 — Error State

On a failed fetch or GraphQL error:

1. The loading indicator is removed.
2. The button is re-enabled with its original label.
3. An inline status message appears below the button:
   - GitHub unreachable: *"Could not reach GitHub. Showing the last saved snapshot."*
   - Token missing or invalid: *"Live data is currently unavailable."* (Do not expose token details to visitors.)
   - Scope or authorization error: *"Live data is currently unavailable."*
4. The static snapshot remains visible — it is never removed on error.

---

## Architecture

### Browser Side (`public/js/github-contributions.js`) — New Module

This module handles fetch orchestration and UI status only.
It does not render the contribution graph — that is the responsibility of the existing renderer.

Responsibilities:
- Render the entry point (quote and button) into the contributions section
- Manage button state: idle → loading → success / error
- Call `GET /api/github/contributions` via `fetch`
- On success, call the existing renderer with the normalized live data
- On error, show the appropriate status message and keep the static snapshot visible
- Announce loading, success, and error states via `aria-live`

Do not duplicate calendar, tooltip, summary, or scroll logic from `contributions.js`.
Do not call the GitHub API directly from the browser.
Do not pass any token from the browser to the server.

### Existing Renderer (`public/js/contributions.js`) — Extended

Extend the existing renderer to accept a normalized live data object as an optional parameter.

Current behavior (static): reads from embedded data or a static JSON snapshot.
New behavior (live): if live data is passed in, use it instead of the static source.

The renderer must not change its output structure — the same calendar, tooltips, summaries,
and scroll behavior must work identically for both static and live data.

Do not rewrite the renderer. Add only the minimum input path needed to accept live data.
Requires SQA approval before editing owner-authored code.

### Server Side (`server.js` — new proxy route)

Add one new GET route:

```
GET /api/github/contributions
```

No request body. No user-supplied token. The server reads the token from the environment.

The server:
1. Checks the in-memory cache. If valid and less than 24 hours old, return cached data immediately.
2. Reads `process.env.GITHUB_TOKEN`. If missing, return a structured error — do not attempt a fetch.
3. Sends a POST request to `https://api.github.com/graphql` with `Authorization: Bearer <token>`.
4. On success, stores the normalized result in the in-memory cache with a timestamp.
5. Returns the normalized response to the browser.
6. On failure, serves stale cache if available; otherwise returns a structured error.
7. Never logs the token at any verbosity level.

#### Caching Rules

- Cache duration: **24 hours** (86,400,000 ms).
- Cache storage: plain in-memory object in `server.js` — no additional npm package required.

```js
let contributionsCache = {
  data: null,
  fetchedAt: null
};
```

- Valid cache: `Date.now() - contributionsCache.fetchedAt < 86_400_000`
- Valid → return cached data with `X-Cache: HIT` header.
- Stale or empty → fetch from GitHub, update cache, return with `X-Cache: MISS` header.
- GitHub unreachable + stale cache exists → return stale data with `X-Cache: STALE` header, log a warning (not the token).
- GitHub unreachable + no cache → return structured error.

#### Response Shapes

Success:
```json
{
  "success": true,
  "cached": false,
  "fetchedAt": "2025-01-01T00:00:00.000Z",
  "data": {
    "totalContributions": 312,
    "weeks": [
      {
        "days": [
          {
            "date": "2025-01-01",
            "count": 4,
            "level": "SECOND_QUARTILE"
          }
        ]
      }
    ]
  }
}
```

Error:
```json
{
  "success": false,
  "error": "descriptive error message safe to return to the browser"
}
```

### GraphQL Query

```graphql
query($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    contributionsCollection(from: $from, to: $to) {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            date
            contributionCount
            contributionLevel
          }
        }
      }
    }
  }
}
```

Variables sent with every request:
- `login` — hardcoded server-side as `"Brixie71"`
- `from` — start of the current contribution year (e.g. `2025-01-01T00:00:00Z`)
- `to` — current date and time at request time (`new Date().toISOString()`)

`contributionLevel` returns a normalized enum:
`NONE`, `FIRST_QUARTILE`, `SECOND_QUARTILE`, `THIRD_QUARTILE`, `FOURTH_QUARTILE`

The renderer maps these to CSS classes independently of GitHub's color scheme.

---

## Files Affected

| File | Change |
|---|---|
| `public/index.html` | Add entry point markup (quote and button) to the Contributions section |
| `public/js/github-contributions.js` | New module — fetch orchestration and UI status only |
| `public/js/contributions.js` | Extend existing renderer to accept optional live data input — requires SQA approval |
| `public/css/components.css` | Loading overlay and toast styles |
| `public/css/pages.css` | Entry point layout (quote and button) |
| `server.js` | New `GET /api/github/contributions` proxy route with in-memory cache |
| `package.json` | Update `npm start` if Option A token loading is approved |
| `.env` | Owner creates manually — `GITHUB_TOKEN=...` — never committed |
| `.gitignore` | Confirm `.env` is listed — add before any other work if missing |
| `test/github-contributions.test.js` | Tests for the proxy route and cache behavior |

Do not modify `public/js/main.js` or `public/js/theme.js` for this feature.

---

## Security Rules

- The PAT is stored only as `GITHUB_TOKEN` in the process environment, not in source code.
- `.env` must be listed in `.gitignore` and must never be committed to the repository.
- The token must never appear in any response body, response header, browser network tab, or server log.
- The browser never sees, handles, or transmits the token at any point.
- The in-memory cache stores only normalized contribution data — never the token.
- Do not expose token status, token prefix, or any partial token value in error responses to the browser.
- Do not add OAuth, GitHub App, or any third-party authentication flow without a separate approved spec.
- Visitors are not authenticating with GitHub. Do not present any UI that implies they are.

---

## Accessibility Requirements

- The **"Load Live GitHub Activity"** button must be keyboard reachable and have a visible focus style.
- The loading state must have a live region (`aria-live="polite"`) announcing *"Fetching GitHub activity…"*
- The success toast must be announced via `aria-live="polite"` or focus movement.
- The error message must be announced via `aria-live="polite"`.
- The button `disabled` state during loading must be communicated to assistive technology.
- The existing calendar DOM must remain accessible at all times and must not be hidden during loading.
- Before a successful live response it displays the static dataset; after success the same DOM displays the live dataset.

---

## QA and Test Requirements

Before reporting done, verify:

- [ ] `.env` is present in `.gitignore` before any other work begins
- [ ] `GITHUB_TOKEN` is never visible in browser DevTools — not in request URL, headers, or response body
- [ ] Token is never present in any server log output at any level
- [ ] `GET /api/github/contributions` returns data with no token in the browser request
- [ ] Second request within 24 hours returns cached data (`X-Cache: HIT`)
- [ ] Cached response renders identically to a fresh fetch
- [ ] Stale cache is served with `X-Cache: STALE` when GitHub is unreachable
- [ ] No cache + GitHub unreachable returns a structured error and keeps static snapshot visible
- [ ] Button disables and shows loading state on click
- [ ] Success state shows toast and live calendar replaces static snapshot
- [ ] Error state re-enables button and shows the correct safe error message
- [ ] Static snapshot is never removed or hidden on error
- [ ] Loading, success, and error states are announced via `aria-live`
- [ ] Contribution graph renders correctly at desktop (≈1440×900) and mobile (≈390×844)
- [ ] Existing static renderer behavior is unchanged when live data is not passed
- [ ] `npm test` passes with no new failures

---

## Approval Gate

Stop before implementation and confirm with SQA:

1. **Token permissions** — Confirm public contributions only. Use the least-privileged PAT configuration that passes the approved GraphQL test query; private contribution access is out of scope.
2. **Token storage option** — Confirm Option A (`--env-file`, requires `npm start` change) or Option B (environment variable set externally). Codex must not change `npm start` without approval.
3. **Username** — Confirm `Brixie71` is the correct GitHub username to hardcode server-side.
4. **Cache duration** — Approved at 24 hours. Shorter intervals require separate SQA approval.
5. **Renderer extension** — Confirm it is acceptable to extend `contributions.js` to accept live data. Codex will not edit this file without explicit approval.
6. **Node.js version** — Confirm Node.js version is 18 or higher for native `fetch`. If lower, `node-fetch` must be added as a dependency with separate SQA approval.

---

## Out of Scope for This Feature

- Any credential UI — visitors do not authenticate with GitHub
- OAuth 2.0 or GitHub App flow
- Private contribution access (future optional enhancement, separate spec required)
- Storing or caching the PAT at any point
- Displaying contributions for any user other than `Brixie71`
- Editing or creating GitHub content
- Any new npm dependencies beyond what is already in `package.json`, unless approved
