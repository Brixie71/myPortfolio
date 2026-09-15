# Feature Spec: GitHub Contributions Live Viewer

**Document type:** CODEX Feature Specification
**Status:** Implemented contract, pending SQA acceptance evidence
**Scope:** GitHub Contributions section, `public/js/`, `public/css/`, `server.js`, tests

---

## Approved Decisions

- Contributions scope: public contributions only.
- GitHub username: `Brixie71`.
- Token storage: `.env` through the `npm start` script using `--env-file-if-exists=.env`.
- Cache duration: 24 hours.
- Renderer extension: approved; `contributions.js` accepts live normalized yearly data.
- Dependencies: no new npm dependency.

---

## Overview

The GitHub Contributions section loads the owner's public GitHub contribution calendar on demand.
Visitors click **Load Live GitHub Activity**. The browser calls the local Express proxy, the server
fetches GitHub GraphQL data with the owner token, and the browser renders stacked yearly calendars.

The browser never sees, handles, or transmits the GitHub token. No visitor credential UI is allowed.

Before a successful live response, no static contribution calendar is displayed. The section keeps
the prompt, button, status region, toast container, and profile link visible. If GitHub is unavailable,
the section reports a safe status message and leaves the button available.

---

## Token Permissions

Use the least-privileged token that can run the approved public-contributions GraphQL query for
`Brixie71`.

Do not request private repository contribution access for this feature. Private contribution access
is a future enhancement and requires separate SQA approval because it broadens token permissions.

Do not expose token status, token prefix, token value, or upstream authorization details in browser
responses, browser headers, browser URLs, or logs.

---

## Token Storage

The server reads `process.env.GITHUB_TOKEN`.

The owner creates `.env` manually:

```text
GITHUB_TOKEN=owner_token_here
```

Rules:

- `.env` must stay listed in `.gitignore`.
- Codex must not create `.env` or write the token value.
- If `GITHUB_TOKEN` is missing, the endpoint returns a safe structured error and does not call GitHub.
- `npm start` may load `.env` through `node --env-file-if-exists=.env server.js`.

---

## User-Facing Flow

### Entry Point

The section displays:

- The GitHub Contributions heading.
- A centered prompt: `"Want to see my GitHub Contributions?."`
- The **Load Live GitHub Activity** button.
- A polite live status region.
- A toast container.
- A GitHub profile link.

No calendar is rendered until live data succeeds.

### Loading State

When the button is clicked:

1. The button is disabled.
2. The button label changes to `Loading...`.
3. The status region announces `Fetching GitHub activity...`.
4. The browser sends `GET /api/github/contributions`.

### Success State

On success:

1. The button is re-enabled.
2. The button label returns to **Load Live GitHub Activity**.
3. A success toast appears and auto-dismisses.
4. `contributions.js` renders one yearly card per active contribution year.

### Error State

On failure:

1. The button is re-enabled.
2. The button label returns to **Load Live GitHub Activity**.
3. The status region displays a safe error message.
4. No empty or partial calendar is rendered.

---

## Browser Architecture

### `public/js/github-contributions.js`

Responsibilities:

- Own fetch orchestration and UI status only.
- Manage button state: idle, loading, success, error.
- Call `GET /api/github/contributions`.
- Pass `result.data.years` to `initContributionCalendar`.
- Announce state changes through `aria-live`.
- Never call GitHub directly.
- Never handle a token.
- Never create contribution cells directly.

### `public/js/contributions.js`

Responsibilities:

- Render yearly contribution cards from normalized live data.
- Render summaries, month labels, contribution cells, tooltips, and legends.
- Exit cleanly when no yearly data is supplied.
- Add `data-reveal` and then `is-visible` to inserted yearly cards so reveal and connector animation start together.

Each active year renders as `.contribution-year-card` containing:

- `.contribution-year-title`
- `.contribution-year-metrics`
- `.contribution-year-calendar`

The calendar covers January 1 through December 31 for completed years. The current year ends at
the request date returned by the server data.

---

## Server Architecture

### Route

```text
GET /api/github/contributions
```

No request body. No user-supplied token.

The server:

1. Returns valid in-memory cache if it is less than 24 hours old.
2. Reads `process.env.GITHUB_TOKEN`.
3. Returns a safe structured error if the token is missing.
4. Discovers `contributionYears` for `Brixie71`.
5. Fetches one contribution calendar per year.
6. Omits zero-contribution years.
7. Stores normalized yearly data in memory.
8. Returns the normalized response to the browser.
9. Serves stale cache if GitHub fails and stale cache exists.
10. Never logs the token.

### Cache

- Duration: 24 hours, or `86_400_000` ms.
- Storage: service-local in-memory object in `lib/github-contributions.js`.
- Fresh cache returns `X-Cache: HIT`.
- Fresh GitHub fetch returns `X-Cache: MISS`.
- Stale cache during upstream failure returns `X-Cache: STALE`.
- Upstream failure with no cache returns a safe structured error.

---

## Response Shape

Success:

```json
{
  "success": true,
  "cached": false,
  "fetchedAt": "2026-06-14T00:00:00.000Z",
  "data": {
    "years": [
      {
        "year": 2026,
        "totalContributions": 42,
        "weeks": [
          {
            "days": [
              {
                "date": "2026-01-01",
                "count": 4,
                "level": "SECOND_QUARTILE"
              }
            ]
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

---

## GraphQL Queries

Discovery query:

```graphql
query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionYears
    }
  }
}
```

Per-year calendar query:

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

Variables:

- `login`: hardcoded server-side as `Brixie71`.
- `from`: January 1 of the target year.
- `to`: December 31 of completed years, or current request timestamp for the current year.

`contributionLevel` maps to the renderer levels independently of GitHub's color scheme.

---

## Connector Behavior

Yearly contribution cards use a single-column downward connector inspired by the Education timeline.

- The line is drawn by `.contribution-year-card:not(:last-child)::before`.
- The circle is drawn by `.contribution-year-card:not(:last-child)::after`.
- The oldest visible year is the final card and has no connector circle.
- The connector line and circle pulse share a synchronized `2.6s` cycle.
- The line completes first, then the circle pulses, then both repeat.
- Reduced-motion preferences disable connector and circle animations.

---

## Files Affected

| File | Responsibility |
|---|---|
| `public/index.html` | Contributions section controls and containers |
| `public/js/github-contributions.js` | Fetch orchestration and UI state |
| `public/js/contributions.js` | Yearly calendar rendering |
| `public/css/components.css` | Calendar, card, toast, and connector styling |
| `public/css/pages.css` | Section layout |
| `server.js` | GitHub proxy route |
| `lib/github-contributions.js` | GitHub requests, normalization, safe errors, and cache |
| `package.json` | Start command with optional `.env` loading |
| `.gitignore` | Keeps `.env` untracked |
| `test/github-contributions.test.js` | Proxy, cache, and renderer behavior |
| `test/portfolio.test.js` | Markup and style contracts |

---

## Security Rules

- Store the PAT only as `GITHUB_TOKEN` in the server environment.
- Keep `.env` untracked.
- Never return token details to the browser.
- Never log token details.
- Never pass a token from browser to server.
- Do not add OAuth, GitHub App, analytics, or visitor authentication without a separate approved spec.

---

## Accessibility Requirements

- The button is keyboard reachable and has visible focus.
- Loading, success, and error states are announced through `aria-live`.
- Disabled button state is communicated during loading.
- Rendered yearly cards use semantic `<article>` containers.
- Each calendar has an accessible year label.
- Calendar summaries provide text alternatives to the visual heatmap.
- Horizontal overflow remains available on narrow screens.
- Reduced-motion preferences are respected.

---

## QA Requirements

Automated checks:

- `.env` is ignored.
- Missing token returns safe structured error without a GitHub call.
- Fresh fetch returns normalized yearly data.
- Second request within 24 hours returns `X-Cache: HIT`.
- Stale cache returns `X-Cache: STALE` during upstream failure.
- No cache plus upstream failure returns a safe structured error.
- Years are sorted newest first.
- Zero-contribution years are omitted.
- Current and completed year date boundaries are correct.
- Renderer exits cleanly without data.
- Renderer creates `.contribution-year-card` containers from yearly data.
- Oldest visible year has no connector circle.
- Connector line and circle animation durations stay synchronized.
- `npm test` passes.

Manual checks:

- Express serves the changed page.
- Button loading, success, error, and retry states work.
- Browser console has no new errors.
- Network response does not expose the token.
- Desktop layout works near `1440x900`.
- Mobile layout works near `390x844`.
- Horizontal calendar scrolling works on mobile.
- Keyboard focus remains visible.
