# Timeline.md

Reuse guide for the serpentine timeline card pattern in the Jhon Brix Brion portfolio.

The current implementation is the **Education section**. The same pattern can be adapted for:
career milestones, product release history, roadmap phases, onboarding steps,
project delivery stages, learning progressions, and certification progress.

---

## What This Component Is

The timeline pattern is a structured card sequence that:

- keeps the section heading in a single-column flow above the grid
- shows cards in a fixed 3-column desktop grid
- stacks cards into a single column on tablet and mobile
- routes a connector line in a serpentine path as rows are added
- connects cards horizontally across a row
- drops the line vertically at the end of each row into the next row
- reverses the next row visually so the line continues naturally
- marks the final card as the current endpoint (terminal state)
- keeps connector animations separate from card content

---

## Where It Lives in This Repo

| Part | File |
|---|---|
| Section markup | `public/index.html` |
| Section layout CSS | `public/css/pages.css` |
| Connector and card CSS | `public/css/components.css` |
| Runtime module | `public/js/sections.js` |

---

## Architecture

The pattern has four parts.

### 1. Section Markup (`public/index.html`)
Defines the Education section heading, the card track container, and the individual timeline cards.
JavaScript reads the cards from the DOM and assigns state after load.

### 2. Section Layout (`public/css/pages.css`)
- Controls the single-column heading and the 3-column desktop grid
- Stores the connector spacing as CSS custom properties on the track
- Applies the mobile stacked fallback via a media query
- Resets explicit grid placement at mobile widths so cards stack normally

### 3. Connector and Card Styling (`public/css/components.css`)
- Styles the entry node (`::before`) and exit line (`::after`) on each card
- Provides three exit directions: right, left, and down
- Provides three entry directions: left, right, and top
- Animates the line flow with separate keyframes for each direction
- Styles the terminal last card distinctly from mid-sequence cards

### 4. Runtime Module (`public/js/sections.js`)
- Assigns explicit grid row and column positions to each card
- Assigns connector direction classes based on visual position
- Marks the last card in the array as the terminal card

---

## Section Markup

```html
<section class="content-band section-alt" id="education">
  <div class="container education-layout">
    <p class="eyebrow education-eyebrow">Education</p>
    <h2 class="education-title">
      A Computer Science foundation that strengthens QA judgment and software understanding.
    </h2>
    <div class="education-card-track" aria-label="Education timeline">
      <article class="timeline-card education-card">
        <p class="timeline-year">2024 (Graduated)</p>
        <h3>Bachelor of Science in Computer Science</h3>
        <p>Tarlac State University, College of Computer Studies</p>
        <p>Supporting details here.</p>
      </article>
      <!-- Additional cards follow the same structure -->
    </div>
  </div>
</section>
```

### Markup Responsibilities

| Class | Responsibility |
|---|---|
| `.education-layout` | Single vertical flow containing heading and track |
| `.education-eyebrow` | Section label above the heading |
| `.education-title` | Main heading |
| `.education-card-track` | Grid container; holds the timeline cards |
| `.education-card` | Individual card; holds content and connector anchors |

---

## Layout CSS

```css
.education-card-track {
  --education-track-gap: 5rem;   /* horizontal connector length */
  --education-row-gap: 4rem;     /* vertical connector length */
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--education-row-gap) var(--education-track-gap);
  align-items: stretch;
  overflow: visible;
  padding: 0.85rem 0 0;
}

.education-card {
  width: 100%;
  max-width: none;
  min-width: 0;
  grid-column: var(--education-grid-column, auto);
  grid-row: var(--education-grid-row, auto);
}

@media (max-width: 1024px) {
  .education-card-track {
    --education-row-gap: 5rem;
    grid-template-columns: 1fr;
    gap: var(--education-row-gap);
  }

  /* Reset explicit placement so cards stack in DOM order */
  .education-card {
    grid-column: auto;
    grid-row: auto;
  }
}
```

### Layout Responsibilities

| Rule | Responsibility |
|---|---|
| `.education-card-track` | Desktop 3-column grid; stores connector spacing as CSS vars |
| `.education-card` | Fills each grid cell; accepts explicit placement from JavaScript |
| Mobile media query | Collapses to a single column; resets explicit placement |

---

## Connector CSS

The connector system uses state classes assigned by JavaScript, not `:first-child` or `:last-child`.

```css
/* Entry node (::before) — placed at the midpoint of the entry edge */
.education-card--entry-left::before,
.education-card--entry-right::before,
.education-card--entry-top::before {
  content: "";
  position: absolute;
  width: 0.82rem;
  height: 0.82rem;
  border-radius: 999px;
  border: 2px solid var(--surface-elevated);
  background: var(--accent);
  opacity: 0;
}

/* Exit line (::after) — draws the connector to the next card */
.education-card--exit-right::after,
.education-card--exit-left::after,
.education-card--exit-down::after {
  content: "";
  position: absolute;
  background-color: var(--accent);
  background-repeat: no-repeat;
  opacity: 0.8;
}

/* Horizontal exit to the right */
.education-card--exit-right::after {
  top: 50%;
  left: 100%;
  width: var(--education-track-gap);
  height: 2px;
  animation: education-connector-flow-horizontal 1.1s linear infinite;
}

/* Horizontal exit to the left */
.education-card--exit-left::after {
  top: 50%;
  right: 100%;
  width: var(--education-track-gap);
  height: 2px;
  animation: education-connector-flow-horizontal-reverse 1.1s linear infinite;
}

/* Vertical drop into the next row */
.education-card--exit-down::after {
  top: 100%;
  left: 50%;
  width: 2px;
  height: var(--education-row-gap);
  animation: education-connector-flow-vertical 1.1s linear infinite;
}

/* Terminal card — current endpoint of the timeline */
.education-card--terminal {
  border-color: var(--accent);
  background: linear-gradient(
      180deg,
      rgba(15, 118, 110, 0.14) 0%,
      rgba(15, 118, 110, 0.06) 26%,
      transparent 100%
    ),
    var(--surface-elevated);
  box-shadow: 0 0 0 1px var(--focus-ring), var(--shadow);
}
```

### Connector Class Responsibilities

| Class | Responsibility |
|---|---|
| `--entry-left` | Node at the left midpoint (card receives line from the left) |
| `--entry-right` | Node at the right midpoint (card receives line from the right) |
| `--entry-top` | Node at the top midpoint (card receives line from above) |
| `--exit-right` | Line drawn to the right toward the next card |
| `--exit-left` | Line drawn to the left toward the next card |
| `--exit-down` | Line dropped vertically into the next row |
| `--terminal` | Distinct styling for the last card in the array |

---

## JavaScript Logic (`sections.js`)

```js
function initEducationTrack()                                   {}
function getEducationPosition(cardIndex, cardsPerRow)           {}
function getEducationEntryDirection(previousIndex, currentIndex, cardsPerRow) {}
function getEducationExitDirection(currentIndex, nextIndex, cardsPerRow)      {}
```

### Function Responsibilities

| Function | Responsibility |
|---|---|
| `initEducationTrack()` | Finds cards; assigns connector classes, grid placement, and terminal state |
| `getEducationPosition(cardIndex, cardsPerRow)` | Maps array index to visual row and column; reverses every second row |
| `getEducationEntryDirection(...)` | Returns whether a card receives an entry from the left, right, or top |
| `getEducationExitDirection(...)` | Returns whether a card exits to the right, left, or down |

---

## Placement Contract (critical)

Array order and visual order are not the same. The serpentine path works like this:

- Row 1 renders left to right
- Row 2 renders right to left
- Row 3 renders left to right again
- This alternates for every new row

Data stays in normal array order. JavaScript maps each index to a visual grid position.

```js
function getEducationPosition(cardIndex, cardsPerRow) {
  const rowIndex    = Math.floor(cardIndex / cardsPerRow);
  const columnIndex = cardIndex % cardsPerRow;
  const visualColumn = rowIndex % 2 === 0
    ? columnIndex + 1
    : cardsPerRow - columnIndex;

  return { row: rowIndex + 1, column: visualColumn };
}
```

This prevents the bug where: the connector logic says a row starts from the right,
but the grid still places the row from the left because DOM order was used instead of explicit placement.

**The stable rule: keep cards in DOM order; derive connector direction from visual position.**

---

## Animation Rules

- Keep card reveal animations separate from connector flow animations.
- Keep line motion directional and lightweight — a moving highlight on a solid base line.
- Use separate keyframes for horizontal and vertical directions.
- Keep the motion continuous rather than tied to scroll position.
- Keep node pulses separate from line movement.
- Let the terminal card stand out through shape, border, wash, or label — not extra motion.
- Respect `@media (prefers-reduced-motion: reduce)` — remove or freeze animations.

Current keyframes used:

| Keyframe | Direction |
|---|---|
| `education-connector-flow-horizontal` | Left to right |
| `education-connector-flow-horizontal-reverse` | Right to left |
| `education-connector-flow-vertical` | Top to bottom |
| `education-node-pulse` | Node entrance pulse |

---

## Reuse: Option 1 — Copy and Rename

Best when you want the same serpentine behavior and a fast starting point.

1. Copy the section layout CSS
2. Copy the connector CSS and keyframes
3. Copy the positioning helpers from `sections.js`
4. Rename every selector, CSS variable, and class modifier consistently
5. Replace the card content structure for your own feature
6. Decide whether the last card should always receive the terminal state

### Content Adaptations by Purpose

| Purpose | Section label | Card label | Terminal card |
|---|---|---|---|
| Career timeline | Experience / Career | Dates or role periods | Current role |
| Product roadmap | Roadmap | Quarters or release names | Current milestone |
| Project delivery | Delivery | Phase names | Active or final phase |
| Certification progress | Certifications | Exam or completion dates | Most recent cert |

---

## Reuse: Option 2 — Generic Module Extract

Best when more than one section or more than one project will depend on this pattern.

Refactor into:

- `timeline.css` — renamed selector tokens, generic connector and card styles
- `timeline.js` — generic grid placement and connector direction logic
- `education-timeline.js` — Education-specific init that calls the generic module
- `project-timeline.js`, `roadmap-timeline.js`, etc. — other section modules as needed

This stops Education-specific naming from leaking into shared UI code.

---

## Minimal Markup Template

```html
<section class="timeline-section">
  <p class="timeline-eyebrow">Section Label</p>
  <h2 class="timeline-title">Section heading</h2>
  <div class="timeline-track" aria-label="[Section] timeline">
    <article class="timeline-card">
      <p class="timeline-year">Step label or date</p>
      <h3>Card title</h3>
      <p>Supporting text</p>
    </article>
  </div>
</section>
```

---

## Behavior Contract

| State | Expected behavior |
|---|---|
| Desktop | 3-column grid; rows alternate direction; connector flows continuously |
| Tablet and mobile | Single-column stack; top-to-bottom connector direction |
| Terminal card | Last array item is visually distinct; reads as current endpoint |
| Reduced motion | Animations removed or frozen |

---

## Accessibility Requirements

- Heading order must be clear and scan-friendly (`h2` for section, `h3` for card titles).
- Cards must be readable without relying on the connector line alone for sequence meaning.
- The terminal state must be understandable through both visual styling and content label.
- Card DOM order must remain logical for reading and screen reader navigation.
- Do not make the connector line the only cue for sequence.

---

## Copy Checklist

- [ ] Copy the section markup structure
- [ ] Copy the desktop grid CSS
- [ ] Copy the mobile stacked fallback
- [ ] Copy the connector CSS and keyframes
- [ ] Copy the placement helpers from `sections.js`
- [ ] Rename every selector, CSS variable, class modifier, and data attribute consistently
- [ ] Replace heading and eyebrow copy
- [ ] Replace card content for your feature
- [ ] Decide whether the last card is always terminal
- [ ] Verify row 1 renders left to right
- [ ] Verify row 2 renders right to left
- [ ] Verify the vertical drop connector aligns correctly between rows
- [ ] Verify the last array item receives terminal styling
- [ ] Verify tablet and mobile stack cleanly without explicit grid placement
- [ ] Verify reduced motion removes animations

## JavaScript Adaptation Checklist

- [ ] Rename selector tokens and class modifiers
- [ ] Keep explicit grid placement logic (`grid-column`, `grid-row` via CSS vars)
- [ ] Keep alternating row mapping (`rowIndex % 2` logic)
- [ ] Keep connector direction calculation based on visual position, not DOM order
- [ ] Decide whether to keep or remove the terminal-card assignment
- [ ] Keep the mobile fallback in CSS aligned with the connector logic

---

## Summary

Use this timeline when you need a structured, readable sequence that can scale beyond a single row
while still feeling deliberate and connected.

Copy the current pattern for quick reuse with a new section name.
Extract it into a generic module if more than one section or project will depend on it.