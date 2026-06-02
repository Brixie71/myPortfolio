# Codex Workflow For This Repo

## Operating Principle
In this repository, **test before changing behavior** whenever the change affects rendering, structure, asset loading, navigation, or server behavior.

## Request Intake Workflow
1. Identify the request type first:
   - implementation request
   - bug report
   - research or design request
2. Confirm the target area and desired outcome.
3. Confirm the constraints:
   - QA-first positioning
   - honest content only
   - minimal file churn
   - repo-compatible HTML, CSS, JavaScript, and Express structure
4. Choose the matching workflow below instead of forcing every request into the same pattern.

## Standard Workflow
1. Read the relevant files first.
2. Identify the actual problem or requested change.
3. Decide whether the request is implementation, debugging, research, or documentation-only.
4. Decide whether the change needs a regression test.
5. Add or update the test first when behavior is changing.
6. Edit the smallest relevant files.
7. Run `npm test` when runtime behavior, structure, rendering, navigation, or server behavior changed.
8. If needed, run the site locally with `npm start`.
9. For documentation-only changes, verify by reading back the updated file instead of forcing runtime tests.
10. Report:
   - files changed
   - reason for change
   - verification result

## Implementation Request Workflow
- Use a prompt shape like:
  - `Change <specific area> so that <desired result>. Keep <constraints>. Verify with <test or check>.`
- Before editing:
  - confirm the exact section or file area
  - confirm what should stay unchanged
  - confirm how success should be verified
- During implementation:
  - prefer the smallest valid change
  - preserve existing structure unless the request requires otherwise
  - add or update tests first when behavior changes

## Bug Report Workflow
- Expect the request to include:
  - page or section affected
  - expected behavior
  - actual behavior
  - viewport, device, or theme when relevant
  - screenshot or reproduction steps if available
  - requested verification after the fix
- Working order:
  1. Reproduce first.
  2. Find the root cause.
  3. Fix the root cause, not only the symptom.
  4. Add or update a regression test when the bug affects behavior or structure.
  5. Verify the fix with the requested check, normally `npm test`.

## Research Or Design Request Workflow
- Use a prompt shape like:
  - `Research <specific topic> for <purpose>. Prioritize <source type>. Keep <constraints>. Summarize <decision or recommendation>.`
- Source priority:
  - official documentation
  - standards or primary sources
  - strong community discussion for tradeoffs, implementation notes, or edge cases
  - visual inspiration sources only for layout or direction, not for technical authority
- Output expectations:
  - separate confirmed facts from opinions
  - summarize the recommended direction before coding
  - avoid copying broad internet patterns into the repo without checking fit

## Content Workflow
- Keep the portfolio QA-first.
- Keep development language supportive, not dominant.
- Avoid inflated marketing phrases.
- Use placeholders only when clearly labeled.
- Ask for owner-provided data when contact links, certifications, or resume content are missing.

## Frontend Workflow
- Use relative paths in HTML for CSS, JS, images, and linked pages.
- Keep CSS split by responsibility.
- Keep JavaScript minimal and focused on interaction.
- Avoid adding dependencies for simple UI changes.

## Debugging Workflow
- Reproduce first.
- Confirm expected vs. actual behavior.
- Use screenshots, viewport details, and theme context when relevant.
- Check whether the issue is caused by:
  - incorrect paths
  - missing assets
  - HTML structure
  - CSS specificity
  - JavaScript behavior
  - Express serving behavior
- Fix the root cause, not only the visual symptom.
