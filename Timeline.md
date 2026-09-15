# Timeline Reuse Guide

This document explains how to reuse the timeline card pattern from the Education section of this portfolio in other projects.

The current implementation is used for Education, but the same pattern can be adapted for:

- career milestones
- product release history
- roadmap phases
- onboarding steps
- project delivery stages
- learning progressions
- certification progress

## What this component is

The timeline pattern is a structured card sequence that:

- keeps the section heading in a single-column flow
- shows cards in a fixed 3-column desktop grid
- stacks cards into a single column on tablet and mobile
- routes the line in a serpentine path as rows are added
- connects cards horizontally across a row
- drops the line vertically at the end of a row into the next row
- reverses the next row visually so the line continues naturally
- treats the final card as the current endpoint
- keeps the connector animation separate from the card content

In this repo, the implementation lives in:

- `public/index.html`
- `public/css/pages.css`
- `public/css/components.css`
- `public/js/sections.js`

## Current architecture

The pattern is split into four parts:

1. **Section markup**
   - `public/index.html`
   - Defines the Education section heading and card list

2. **Section layout**
   - `public/css/pages.css`
   - Controls the single-column heading flow
   - Controls the desktop grid and mobile stacked fallback
   - Applies explicit grid placement for serpentine rows

3. **Connector and card styling**
   - `public/css/components.css`
   - Styles the connector nodes and animated line segments
   - Styles the terminal last card

4. **Runtime module**
   - `public/js/sections.js`
   - Assigns connector direction classes
   - Assigns explicit grid row and column positions
   - Marks the last card in the array as the terminal card

## Section markup

The current section uses this structure:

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
        <p>Supporting details...</p>
      </article>
    </div>
  </div>
</section>
```

### What each markup block does

- `.education-layout`
  - keeps the whole section in one vertical flow
- `.education-eyebrow`
  - renders the section label
- `.education-title`
  - renders the main heading as the second row
- `.education-card-track`
  - contains the timeline cards
- `.education-card`
  - holds the card content and the connector anchors

## CSS structure

If you want to reuse the current pattern, copy the layout CSS in this shape and then rename it for your own feature.

```css
.education-card-track {
  --education-track-gap: 5rem;
  --education-row-gap: 4rem;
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

  .education-card {
    grid-column: auto;
    grid-row: auto;
  }
}
```

### What each layout block does

- `.education-card-track`
  - creates the desktop 3-column grid
  - controls the horizontal and vertical connector spacing
- `.education-card`
  - fills each grid cell
  - accepts explicit row and column placement from JavaScript
- mobile media block
  - collapses the layout into a single column
  - resets explicit grid placement so the cards stack normally

## Connector CSS structure

The connector system uses state classes instead of depending only on `:first-child` or `:last-child`.

```css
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

.education-card--exit-right::after,
.education-card--exit-left::after,
.education-card--exit-down::after {
  content: "";
  position: absolute;
  background-color: var(--accent);
  background-repeat: no-repeat;
  opacity: 0.8;
}

.education-card--exit-right::after {
  top: 50%;
  left: 100%;
  width: var(--education-track-gap);
  height: 2px;
  animation: education-connector-flow-horizontal 2.6s linear infinite;
}

.education-card--exit-left::after {
  top: 50%;
  right: 100%;
  width: var(--education-track-gap);
  height: 2px;
  animation: education-connector-flow-horizontal-reverse 2.6s linear infinite;
}

.education-card--exit-down::after {
  top: 100%;
  left: 50%;
  width: 2px;
  height: var(--education-row-gap);
  animation: education-connector-flow-vertical 2.6s linear infinite;
}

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

### What each connector block does

- `.education-card--entry-left::before`
  - places the node on the left midpoint of a card
- `.education-card--entry-right::before`
  - places the node on the right midpoint of a card
- `.education-card--entry-top::before`
  - places the node on the top midpoint of a card
- `.education-card--exit-right::after`
  - draws the horizontal line to the next card on the right
- `.education-card--exit-left::after`
  - draws the horizontal line to the next card on the left
- `.education-card--exit-down::after`
  - draws the vertical drop into the next row
- `.education-card--terminal`
  - marks the last card in the array as the visible timeline endpoint

## Line animation guidance

The current line animation is a solid line with a moving highlight. The connector line
and node pulse share the same `2.6s` cycle so the line finishes first, then the node
pulses, then both repeat together.

Use these rules if you want the same effect:

- keep the connector base solid
- animate only the highlight sweep
- let the horizontal and vertical directions have separate keyframes
- keep the motion continuous instead of tied to scroll state
- keep the node pulse synchronized with the line cycle
- disable connector and node animations under reduced motion

The current implementation uses:

- `education-connector-flow-horizontal`
- `education-connector-flow-horizontal-reverse`
- `education-connector-flow-vertical`
- `education-node-pulse`

That split makes the pattern easier to reuse in future projects where the line direction changes by row.

The connector keyframes complete their sweep at about `42%` of the cycle and hold the
completed line through `100%`. `education-node-pulse` stays idle until the line sweep
finishes, pulses near the middle of the remaining cycle, and settles before the next
repeat.

## `sections.js` structure

The current implementation mixes:

- section-specific card positioning
- timeline connector direction logic
- terminal-card state assignment

Here is the current module shape in simplified form:

```js
function initEducationTrack() {}
function getEducationPosition(cardIndex, cardsPerRow) {}
function getEducationEntryDirection(previousIndex, currentIndex, cardsPerRow) {}
function getEducationExitDirection(currentIndex, nextIndex, cardsPerRow) {}
```

### What each function is responsible for

- `initEducationTrack()`
  - finds the cards
  - assigns connector classes
  - assigns explicit grid positions
  - marks the last card in the array as terminal
- `getEducationPosition(cardIndex, cardsPerRow)`
  - converts array order into visual row and column placement
  - reverses every second row visually
- `getEducationEntryDirection(...)`
  - determines whether a card receives an entry from the left, right, or top
- `getEducationExitDirection(...)`
  - determines whether a card exits to the right, left, or down

## Placement contract

The important rule is that array order and visual order are not always the same.

The current Education timeline behaves like this:

- row 1 renders left to right
- row 2 renders right to left
- row 3 renders left to right again
- this continues for every new row

That means the data stays in normal array order, but the visual grid placement alternates by row.

The current mapping logic is:

```js
function getEducationPosition(cardIndex, cardsPerRow) {
  const rowIndex = Math.floor(cardIndex / cardsPerRow);
  const columnIndex = cardIndex % cardsPerRow;
  const visualColumn = rowIndex % 2 === 0 ? columnIndex + 1 : cardsPerRow - columnIndex;

  return {
    row: rowIndex + 1,
    column: visualColumn,
  };
}
```

This is what prevents the bug where the line path reverses, but the row still starts visually from the left.

## Reuse strategy

There are two good ways to reuse this pattern.

### Option 1: Copy and rename the existing pattern

Best when:

- you want the exact same serpentine timeline behavior
- you want a fast starting point
- the new project already uses vanilla JS and CSS

What to do:

1. Copy the section layout CSS
2. Copy the connector CSS and keyframes
3. Copy the positioning helpers from `sections.js`
4. Rename the selectors consistently
5. Replace the card content structure for your own project

### Option 2: Extract a generic timeline module

Best when:

- you want to reuse this pattern more than once
- you want both Education-style and Project-style timelines
- you want cleaner separation between generic layout and section-specific content

In that version:

- one generic module handles grid placement and connector state
- one generic CSS file handles timeline visuals
- section-specific markup only provides the content

That is the better long-term design if this becomes a reusable UI primitive in the repo.

## Minimal structure

The pattern needs these parts:

```html
<section class="timeline-section">
  <p class="timeline-eyebrow">Section Label</p>
  <h2 class="timeline-title">Timeline Heading</h2>
  <div class="timeline-track">
    <article class="timeline-card">
      <p class="timeline-year">Step label</p>
      <h3>Card title</h3>
      <p>Supporting text</p>
    </article>
  </div>
</section>
```

The current repo writes the Education cards directly in HTML and lets JavaScript assign the visual placement and connector state after load.

## Behavior contract

The timeline should behave like this:

- desktop state:
  - heading remains single-column
  - cards render in a 3-column grid
  - each completed row alternates direction visually
  - the line connects card-to-card continuously through rows
- mobile and tablet state:
  - cards collapse into a normal vertical stack
  - the line switches to a top-to-bottom connector
- terminal state:
  - the last card in the array is visually distinct
  - it reads as the current end of the timeline

The current JavaScript follows that pattern by assigning:

- `--education-grid-column`
- `--education-grid-row`
- `education-card--entry-*`
- `education-card--exit-*`
- `education-card--terminal`

## Why the current implementation works

The important layout rule is that the visual row reversal happens through explicit grid placement, not DOM reordering.

That prevents the bug where:

- the connector logic says a row starts from the right
- but the grid still places the row from the left

The stable approach is:

- keep the cards in normal array order
- map each array index to a visual row and column
- derive connector directions from visual position
- reserve the terminal styling for the final array item

That keeps the content model simple while letting the layout behave like a proper timeline.

## What to change for a different purpose

### Career timeline

Change:

- section label to `Experience` or `Career`
- card labels to dates or role periods
- terminal card to the current role

### Product roadmap

Change:

- section label to `Roadmap`
- card labels to quarters or release names
- terminal card to the current milestone

### Project delivery timeline

Change:

- section label to `Delivery`
- card labels to project phases
- terminal card to the active phase or final shipped step

## Copy checklist

If you are using this guide to move the timeline into another project, use this order:

1. Copy the section markup structure
2. Copy the desktop grid CSS
3. Copy the mobile stacked fallback
4. Copy the connector CSS and keyframes
5. Copy the placement helpers from JavaScript
6. Rename every selector and data reference consistently
7. Replace the card content for your own feature
8. Decide whether the last card should always be the terminal state

## JavaScript adaptation checklist

If reusing the current `sections.js` logic for another purpose:

1. Rename the selector tokens
2. Keep the explicit grid placement logic
3. Keep the alternating row mapping logic
4. Keep connector direction calculation based on visual position
5. Decide whether to keep or remove the terminal-card class
6. Keep the mobile fallback in CSS aligned with the connector logic

## Accessibility and readability requirements

Keep these in any reused version:

- heading order should stay clear and scan-friendly
- cards should remain readable without relying on the connector line alone
- the last state should be understandable through both styling and content
- card order in the DOM should still be logical for reading and screen navigation

Do not make the connector line the only cue for sequence.

## Animation guidance for future projects

If you reuse this pattern elsewhere:

- keep card reveal animations separate from connector flow
- keep line motion directional and lightweight
- synchronize connector flow and node pulse when both are present
- avoid tying the line animation to hover or drag states
- let the terminal card stand out through shape, border, wash, or label treatment rather than extra motion
- keep reduced-motion behavior explicit for both line and node animations

This keeps the timeline readable first and decorative second.

## Integration checklist

Use this checklist when moving the pattern into another project:

- copy the section markup
- copy the layout CSS
- copy the connector CSS
- copy the placement helpers
- rename selectors
- replace the heading copy
- replace the card copy
- verify the first row renders left to right
- verify the second row renders right to left
- verify the line drops into the next row correctly
- verify the last array item receives the terminal styling
- verify tablet and mobile stack cleanly

## Recommended extraction path

If you plan to reuse this pattern more than once, refactor it into:

- `timeline.css`
- `timeline.js`
- optional section modules like:
  - `education-timeline.js`
  - `project-timeline.js`
  - `roadmap-timeline.js`

That is the cleanest way to stop Education-specific naming from leaking into shared UI code.

## Summary

Use this timeline pattern when you need a structured, readable sequence that can scale beyond a single row while still feeling deliberate.

Copy the current pattern for quick reuse. Extract it into a generic module if more than one section or more than one project will depend on it.
