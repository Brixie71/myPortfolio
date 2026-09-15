# Yearly GitHub Contribution Calendars Design

## Goal

Display all available public contribution history for `Brixie71` as stacked yearly calendar
containers, newest year first.

## Data Flow

The existing `GET /api/github/contributions` endpoint remains the only browser-facing API.
On a cache miss, the server:

1. Queries GitHub GraphQL for `user(login: "Brixie71") { contributionsCollection { contributionYears } }`.
2. Sorts the returned years newest first.
3. Requests one `contributionCalendar` for each year using January 1 through December 31.
4. Uses the current timestamp as the end date for the current year.
5. Normalizes each result into `{ year, totalContributions, weeks }`.
6. Removes years where `totalContributions` is zero.
7. Caches the complete normalized yearly response for 24 hours.

The token remains server-side and only public contributions are requested.

## Response Shape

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
        "weeks": []
      },
      {
        "year": 2025,
        "totalContributions": 18,
        "weeks": []
      }
    ]
  }
}
```

## Page Layout

The existing contribution section heading, live-load button, status message, toast, and profile
link remain. The page starts with the button-only entry point and does not render a calendar
until live data succeeds.

Each active year receives one `.contribution-year-card` container containing:

- A visible year heading, such as `2026`
- Total contributions, active days, and peak day for that year
- One full January 1 through December 31 calendar with month labels, except the current year
  ends at the request date
- The existing Less-to-More legend

Containers are stacked vertically in descending year order in a single column. The year title,
metrics, calendar, and legend are centered within the same card. Each calendar retains
horizontal scrolling on narrow screens. The current year appears first.

## Initial and Error States

Before live data succeeds, no static calendar is displayed. The contribution section shows the
button, status region, toast container, and profile link only. If the API fails, the section keeps
that UI visible and reports a safe status message. After live data succeeds, the yearly card list
is inserted below the controls.

## Connector Behavior

The yearly cards reuse a timeline-style downward connector:

- `.contribution-year-card:not(:last-child)::before` draws the vertical connector line.
- `.contribution-year-card:not(:last-child)::after` draws the circle beneath the card.
- The oldest visible year is the final card and does not render a circle or connector.
- Cards receive `data-reveal` and then `is-visible` after insertion so connector animation starts
  with the card reveal.
- The line and circle share a `2.6s` cycle: the line completes first, then the circle pulse runs,
  then both repeat together.
- Reduced-motion preferences disable the connector and circle animations.

## Browser Architecture

`public/js/contributions.js` remains responsible for calendar construction, tooltips, summaries,
legends, and scroll behavior. It will render either:

- no calendar when no yearly data is provided, or
- an array of normalized yearly datasets.

`public/js/github-contributions.js` continues to manage only fetch and UI state. It passes
`result.data.years` to the renderer and does not create contribution cells.

## Error Handling

- If discovery of contribution years fails, return the existing safe error response.
- If any yearly query fails, the complete refresh fails and stale cached data is returned when available.
- If no stale cache exists, the button/status UI remains visible without rendering a calendar.
- Empty years are omitted rather than displaying empty containers.
- Token details and upstream GitHub messages are never returned to the browser.

## Accessibility

- Each yearly container is an `<article>` with an accessible year heading.
- Each calendar has an `aria-label` containing its year.
- Status changes continue through the existing polite live region.
- Calendars remain keyboard-independent informational graphics with text summaries.
- Horizontal overflow remains available at mobile widths.

## Testing

Automated tests cover:

- contribution-year discovery
- newest-first sorting
- current and completed year date boundaries
- one normalized response per active year
- omission of zero-contribution years
- 24-hour HIT and stale-cache behavior
- stacked yearly markup and renderer contracts
- button/status preservation on errors
- no connector circle on the oldest visible year
- synchronized connector line and circle animations

Manual browser checks cover desktop and mobile stacking, horizontal calendar scrolling, loading,
success, failure, keyboard focus, console output, and network responses.
