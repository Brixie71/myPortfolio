# Prompting Guide

Use this guide when asking Codex to update this portfolio repository.

## Good Prompt Patterns

### Good Prompt: content update
`Update the summary section to sound more recruiter-friendly for a QA Engineer role. Keep it honest and under 80 words.`

### Good Prompt: styling change
`Change the project card paragraph text to justified alignment only. Do not affect headings or buttons.`

### Good Prompt: new page
`Create a new project detail page for my Laravel API work and add a card for it on the homepage. Keep the QA-first positioning.`

### Good Prompt: QA artifact addition
`Add a new QA case study page template with sections for scope, test cases, defects found, and lessons learned. Leave placeholder text where I still need to add real details.`

### Good Prompt: verification-focused request
`Fix the broken mobile navigation and add a regression test so the issue does not come back.`

### Good Prompt: bug report
`The Education timeline breaks on desktop after the first row. The connector drops on the right, but the next row still starts from the left. Check the attached screenshot, find the root cause, fix it, and verify with npm test.`

`The mobile navigation is broken below 640px. The menu opens, but it does not close on the second tap. Reproduce it, fix the root cause, and add a regression test.`

For bug reports, include:
- the page or section affected
- expected behavior
- actual behavior
- viewport, device, or theme if relevant
- screenshot or reproduction steps if available
- what kind of verification you want after the fix

### Research Prompt: design inspiration
`Find 3 portfolio timeline designs for inspiration. Use visual sources for layout ideas, but keep the implementation compatible with this repo's vanilla HTML, CSS, and JavaScript structure.`

### Research Prompt: implementation guidance
`Research how to build an accessible expanding timeline in vanilla JavaScript. Prioritize official documentation and primary sources for technical guidance, then use community discussions only for tradeoffs or edge cases. Summarize the recommended approach before coding.`

### Research Prompt: feasibility or discussion
`Look for official docs, standards, or primary sources first, then gather a few strong community discussions about whether a proposed feature is practical in this stack. Separate confirmed facts from opinions.`

## Weak Prompt Patterns

### Weak Prompt
`Make it better.`
`Do it.`
`Improve it`
`make it`
`revise it`

Why it is weak:
- no target area
- no success criteria
- no scope boundary
- not software engineer thinking

### Weak Prompt
`Rewrite everything to be more professional.`

Why it is weak:
- too broad
- high risk of unnecessary churn
- likely to overwrite useful structure


## Better Prompt Formula
Use the formula that matches the type of request.

### Implementation request
`Change <specific area> so that <desired result>. Keep <constraints>. Verify with <test or check>.`

Example:

`Change the contact section so that it includes placeholder cards for email, GitHub, and LinkedIn. Keep the current layout system and verify with npm test.`

### Bug report
`In <page or section>, <actual behavior>. Expected <expected behavior>. Reproduce by <steps or context>. Fix the root cause and verify with <test or check>.`

Example:

`In the Education section, the second row starts from the wrong side after the connector drops. Expected the row to start from the right. Check the screenshot, fix the root cause, and verify with npm test.`

### Research or design request
`Research <specific topic> for <purpose>. Prioritize <source type>. Keep <constraints>. Summarize <decision or recommendation>.`

Example:

`Research timeline card designs for the Education section. Prioritize visual inspiration for layout ideas and official technical references for implementation constraints. Summarize 2 or 3 strong directions before coding.`

## When To Give More Context
Add more context when the task depends on:
- your real work history
- project-specific wording
- exact contact details
- certification names
- real QA artifacts

If the repository does not already contain those facts, Codex should not invent them.
