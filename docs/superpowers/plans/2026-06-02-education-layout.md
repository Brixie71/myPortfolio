# Education Layout Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rework the homepage Education section into a single-column heading layout with connected cards that flow horizontally on desktop and in a horizontal left-right sequence on mobile.

**Architecture:** Keep the change isolated to the existing Education section in `public/index.html` and style it with CSS only. Update the test suite to enforce the section structure and the presence of the responsive card layout hooks.

**Tech Stack:** Static HTML, CSS, Node.js built-in test runner

---

### Task 1: Add failing regression test for the Education structure

**Files:**
- Modify: `test/portfolio.test.js`
- Test: `test/portfolio.test.js`

- [ ] **Step 1: Write the failing test**

Add assertions that verify:
- the Education section heading uses separate eyebrow and `h2` elements before the card track
- the cards are wrapped in a dedicated container
- the container uses dedicated classes for horizontal desktop flow and sequential connection styling

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL in the new Education structure test because the current markup has no dedicated card track wrapper.

- [ ] **Step 3: Write minimal implementation**

Update `public/index.html` to add the Education card track wrapper and semantic classes. Update CSS in `public/css/pages.css` and `public/css/components.css` to implement the responsive layout and connection styling.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS for the new Education structure test and existing site tests.
