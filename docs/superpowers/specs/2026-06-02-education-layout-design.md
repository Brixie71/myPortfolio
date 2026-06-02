# Education Layout Design

**Scope:** Rework only the Education section on the homepage.

**Intent:** Keep the section recruiter-friendly while making the education timeline easier to scan and easier to extend with additional cards over time.

## Approved Direction

- The Education section remains a single container.
- Row 1 contains only the `Education` eyebrow label.
- Row 2 contains only the section title.
- Row 3 contains the education cards.
- In desktop/web view, cards appear in a fixed horizontal row that wraps naturally as more cards are added.
- In mobile view, cards switch to a horizontal left-right sequence.
- Cards are visually connected in sequence with a line treatment that continues as new cards are appended.
- Motion stays subtle and decorative only, with a single draw-in connector and a soft node pulse.

## Implementation Notes

- Keep existing content intact unless minor wrapper changes are needed for layout.
- Use CSS-first behavior; avoid adding JavaScript when layout and motion can be handled in markup and styles.
- Preserve existing card styling patterns where possible.
- Respect reduced-motion preferences for the connection animation.
