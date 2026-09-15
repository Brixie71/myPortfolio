# Theme Synchronization Reuse Guide

This document explains how the portfolio keeps the header, body, content, and
theme controls visually synchronized when switching between light and dark mode.

The pattern works in vanilla HTML, CSS, and JavaScript projects, including static
multi-page sites served by Express. Express is not responsible for theme changes;
the browser applies them through shared CSS custom properties.

The owner/SQA accepted the synchronization fix on 2026-09-15.

---

## What This Pattern Is

The pattern combines:

- one active theme on the root `<html>` element
- shared light and dark color tokens
- an early theme bootstrap on every page
- a browser module for switching, persistence, and system preference updates
- immediate color changes, separate from movement animations

It does not require a framework, animation library, or floating panel. A normal
button can trigger the same theme update. Use [FLOATING-CARD.md](FLOATING-CARD.md)
when the control should live in the portfolio's slide-out panel.

## Where It Lives in This Repo

| Part | File |
|---|---|
| Early bootstrap | `public/index.html`, `public/resume.html`, `public/projects/*.html` |
| Theme state and controls | `public/js/theme.js` |
| Runtime initialization | `public/js/main.js` |
| Color tokens, header, body, panel | `public/css/main.css` |
| Buttons, cards, contribution cells | `public/css/components.css` |
| Page-specific token consumers | `public/css/pages.css` |
| Browser regression check | `tests/browser/theme-sync.cjs` |
| SQA smoke-test checklist | `tests/manual/smoke-test.md` |

## The Original Problem

The root theme already changed correctly. Different elements painted their new
colors at different speeds because their CSS transition rules differed:

| Element | Before the fix |
|---|---|
| Body background and inherited text | 250 ms transition |
| Header and most content surfaces | Immediate change |
| Theme panel background and border | 250 ms transition |
| Buttons | 200 ms background/border transitions |
| Contribution-cell borders | 160 ms transition |

For example, the header could already be dark while the body was still fading
from light to dark. Text inheriting the body's animated color could also lag
behind text with its own token-based color.

This was a transition-timing defect, not separate header and body theme state.
If a different project stays mismatched after transitions finish, also inspect
hardcoded colors, scoped token overrides, selector specificity, and duplicate
theme state before applying this fix.

## Architecture

### 1. Root Theme State

The active value lives on `document.documentElement.dataset.theme`:

```html
<html lang="en" data-theme="dark">
```

Do not independently toggle a header class, body class, and card class. One root
attribute lets every token consumer respond to the same update.

### 2. Shared CSS Tokens

Define the light values once, then override the same tokens for dark mode.
This is a simplified example using a subset of this repository's palette:

```css
:root {
  --bg: #f5f1ea;
  --surface: #fffdf8;
  --text: #1e1d1a;
  --line: #d9d0c2;
  color-scheme: light;
}

:root[data-theme="dark"] {
  --bg: #101412;
  --surface: #171d1a;
  --text: #eef2ef;
  --line: #31413a;
  color-scheme: dark;
}

body {
  color: var(--text);
  background: var(--bg);
}

.site-header {
  color: var(--text);
  background: var(--bg);
  border-bottom: 1px solid var(--line);
}

.card {
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--line);
}
```

Replace the palette with the receiving project's approved colors. The portfolio
also has dedicated header, footer, muted surface, accent, and shadow tokens;
preserve those distinctions when copying its complete implementation.

### 3. Early Bootstrap

Place the theme bootstrap in each page's `<head>`, before stylesheet links, to
apply the initial preference before the page paints. Adapt this theme-only example:

```html
<script>
  (() => {
    let saved = null;
    try {
      saved = localStorage.getItem("portfolio-theme");
    } catch {
      // Continue with the system preference when storage is unavailable.
    }
    const system = matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark" : "light";
    const theme = saved === "light" || saved === "dark" ? saved : system;
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  })();
</script>
```

Use the same storage key in the bootstrap and runtime. Rename it consistently
when adapting the pattern. For a site with a Content Security Policy, integrate
the bootstrap with that project's approved script policy rather than weakening it.

The portfolio homepage also initializes reveal behavior in its head script.
That reveal setup is separate from theme synchronization and is not needed here.

### 4. Runtime Module

The existing `public/js/theme.js` has these responsibilities:

| Function | Responsibility |
|---|---|
| `getStoredTheme()` | Reads and validates the saved light/dark choice |
| `getSystemTheme()` | Reads the browser's preferred color scheme |
| `getActiveTheme()` | Reads the root attribute |
| `applyTheme(theme)` | Updates the root attribute and browser color scheme |
| `persistTheme(theme)` | Saves a user choice, tolerating storage failure |
| `updateThemeUi(panel)` | Labels the button with the next available mode |
| `bindSystemThemeSync(panel)` | Follows system changes when no saved choice exists |
| `initTheme()` | Initializes the panel and registers interaction handlers |

The central update is small; this is the actual function from the runtime:

```js
function applyTheme(theme) {
  const resolvedTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = resolvedTheme;
  document.documentElement.style.colorScheme = resolvedTheme;
}
```

When a user switches modes, apply the next theme, persist it, then update the
control label. Do not delay the root update with a timer or apply it separately
to each page section.

The full runtime includes floating-panel creation, focus handling, and Escape
behavior. Copy that module for the existing panel experience, or adapt only its
theme-state functions to the receiving project's own controls. Initialize once
per page and preserve the existing focus position during initialization.

## CSS Correction

The accepted fix changed only color-related transition declarations in production
CSS. It did not change the palette, markup, theme JavaScript, or server behavior.

| Selector | Accepted change |
|---|---|
| `body` | Removed background-color and color transitions |
| `.theme-card-body` | Removed background-color and border-color transitions |
| `.theme-mode-button` | Kept only the transform transition |
| `.button` | Kept only the transform transition |
| `.contribution-cell` | Kept only the transform transition |

For example, a button previously used:

```css
.button {
  transition: transform 0.2s ease, border-color 0.2s ease,
    background-color 0.2s ease;
}
```

It now uses:

```css
.button {
  transition: transform 0.2s ease;
}

.button:hover {
  transform: translateY(-1px);
}
```

The button still lifts on hover, but its colors switch immediately. Hover color
changes also become immediate; that is an intentional consequence of this policy.

## Why the Correction Works

Changing the root attribute updates the shared tokens. Removing color transitions
lets the consuming elements paint their target colors without an intermediate fade.

Adding a matching duration only to the header would leave other surfaces, borders,
and text with different behavior. Removing all transitions globally would also
remove unrelated movement. Instead, the fix explicitly separates color changes
from transform and reveal animations.

Immediate synchronization does not mean every surface must have the same color.
Headers, cards, and backgrounds can retain different tokens and transparency;
they must reach their respective theme values together.

## Animation and Accessibility Rules

- Avoid `transition: all`; it can reintroduce unintended color interpolation.
- Audit background, text, border, shadow, SVG fill/stroke, and pseudo-element rules.
- Preserve intentional transform and opacity animations separately.
- Keep controls keyboard reachable, clearly labeled, and visibly focused.
- Test contrast in both settled themes; removing a fade does not prove contrast.
- Respect reduced motion for movement effects independently of the theme fix.

For a new project, a targeted reduced-motion rule can look like this:

```css
@media (prefers-reduced-motion: reduce) {
  .theme-card,
  .theme-mode-button,
  .button {
    transition: none;
  }
}
```

This is adaptation guidance, not an additional change made by the accepted fix.
The regression run included reduced-motion settings but did not certify all
existing movement effects as disabled.

## Integration Checklist

1. Identify the receiving project's current theme owner and token definitions.
2. Keep one root light/dark value rather than introducing competing theme state.
3. Connect every relevant surface and text style to the shared tokens.
4. Add or preserve the early bootstrap on every page.
5. Keep bootstrap and runtime storage keys and preference rules consistent.
6. Remove color transitions from all affected surfaces and controls.
7. Preserve explicitly named movement animations and reduced-motion behavior.
8. Check late-rendered content, open menus, dialogs, and pseudo-elements too.
9. Validate both switching directions before asking for SQA acceptance.

For another framework, retain its existing theme provider and adapt the CSS
policy. Do not add a second independent theme controller beside it.

## Validation Strategy

The regression was written before the CSS correction. Its first successful
browser connection reproduced active background, text, and border transitions
immediately after switching. After the correction, the same checks passed.

Run the checks in this repository separately:

```powershell
npm test
node --test tests/browser/theme-sync.cjs
```

The browser script uses Node's test runner and native WebSocket with Chromium's
DevTools Protocol. It requires a Node version providing global `fetch` and
`WebSocket`, plus an installed Chromium-based browser. It defaults to Microsoft
Edge's Windows installation path; set `BROWSER_PATH` for another executable.
It adds no npm dependencies and starts/stops its own Express server and browser.

The browser check covers:

- six public pages at 1440x900 and 390x844
- light-to-dark and dark-to-light switching
- both normal and reduced-motion preferences: 48 switches total
- immediate versus 300 ms settled computed colors and shadows
- absence of active color-related CSS transitions after switching
- saved theme matching the active root theme
- horizontal overflow and Escape closing the panel
- console exceptions and failed network requests
- homepage screenshots for both themes and both viewport sizes

Screenshots are written to the temporary directory printed by the test. For
another project, adapt the server import, page list, theme-control selectors,
storage key, capture targets, and project-specific network expectations.

The current script reports the portfolio's existing `/favicon.ico` 404 separately.
Do not carry that exception into another project without verifying it applies.
It checks rendered DOM styles but does not fully cover pseudo-elements, loaded
GitHub contribution data, hover states, or theme persistence after a reload.

### Manual SQA Checklist

- [ ] Switch both ways while watching header, body, text, cards, and controls.
- [ ] Scroll through all sections and switch with the mobile menu open.
- [ ] Test loaded contribution cells and other dynamically inserted content.
- [ ] Reload and navigate between pages to check preference persistence.
- [ ] With no saved preference, change the system theme and check synchronization.
- [ ] Check keyboard focus, toggle labels, hover movement, and drawer behavior.
- [ ] Repeat with reduced motion enabled.
- [ ] Inspect screenshots and console/network results independently of assertions.

## Accepted Validation Record

On 2026-09-15, the browser regression passed all 48 switches, and homepage light
and dark screenshots were visually inspected at desktop and mobile dimensions.
The owner/SQA subsequently accepted the fix.

The default `npm test` suite remained at 37 passing tests and one pre-existing
instruction-wording failure: the test expected "QA-first hybrid portfolio" while
`AGENTS.md` said "QA-first portfolio". The existing missing favicon also remained.
Neither issue was changed as part of the theme correction.

## Summary

Use one root theme, shared tokens, consistent initialization, and immediate color
updates. Keep movement animations separate. Validate the transition moment, not
just the final dark-mode screenshot, before treating the synchronization as fixed.
