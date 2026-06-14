# RESEARCH.md

Reference sources for the Jhon Brix Brion portfolio.
Codex reads this file when it needs to verify behavior, look up a standard, or confirm a browser API.

This file is located at: `docs/references/RESEARCH.md`

---

## How to Use This File

- Use these sources to verify facts before proposing a change.
- Always prefer the official source over a tutorial or Stack Overflow answer.
- If a source contradicts your training data, trust the official source.
- Do not cite a source you have not actually checked for the current task.
- If a relevant source is missing from this file, note it in the Completion Report under `Known gaps`.

**When to use MDN vs W3Schools:**
- **MDN** — use for precise technical accuracy, full API specifications, edge cases, and browser compatibility. This is the primary source.
- **W3Schools** — use as a secondary source for quick readable examples, beginner-friendly explanations, and syntax reminders. If W3Schools and MDN conflict, trust MDN.

---

## HTML

| Topic | MDN (primary) | W3Schools (secondary) |
|---|---|---|
| HTML element reference | https://developer.mozilla.org/en-US/docs/Web/HTML/Element | https://www.w3schools.com/tags/default.asp |
| Semantic HTML and landmarks | https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles | https://www.w3schools.com/html/html5_semantic_elements.asp |
| `<article>` element | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/article | https://www.w3schools.com/tags/tag_article.asp |
| `<section>` element | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/section | https://www.w3schools.com/tags/tag_section.asp |
| `<aside>` element | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/aside | https://www.w3schools.com/tags/tag_aside.asp |
| `<header>` element | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/header | https://www.w3schools.com/tags/tag_header.asp |
| `<footer>` element | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/footer | https://www.w3schools.com/tags/tag_footer.asp |
| `<nav>` element | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/nav | https://www.w3schools.com/tags/tag_nav.asp |
| `<main>` element | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/main | https://www.w3schools.com/tags/tag_main.asp |
| `<div>` and `<span>` | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/div | https://www.w3schools.com/tags/tag_div.asp |
| Heading hierarchy `<h1>`–`<h6>` | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/Heading_Elements | https://www.w3schools.com/html/html_headings.asp |
| `<head>` metadata — viewport, charset, description | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta | https://www.w3schools.com/tags/tag_meta.asp |
| `<link>` — stylesheets and external resources | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/link | https://www.w3schools.com/tags/tag_link.asp |
| `<script>` — loading JS modules | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script | https://www.w3schools.com/tags/tag_script.asp |
| Link and anchor `<a>` | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a | https://www.w3schools.com/tags/tag_a.asp |
| `<button>` element | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button | https://www.w3schools.com/tags/tag_button.asp |
| `<form>` and form elements | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form | https://www.w3schools.com/html/html_forms.asp |
| `<input>` element | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input | https://www.w3schools.com/tags/tag_input.asp |
| `<img>` and alt text | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img | https://www.w3schools.com/tags/tag_img.asp |
| `<table>` elements | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table | https://www.w3schools.com/html/html_tables.asp |
| `<ul>`, `<ol>`, `<li>` | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ul | https://www.w3schools.com/html/html_lists.asp |
| `<details>` and `<summary>` | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details | https://www.w3schools.com/tags/tag_details.asp |
| `<dialog>` element | https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog | https://www.w3schools.com/tags/tag_dialog.asp |
| `data-*` custom attributes | https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/data-* | https://www.w3schools.com/tags/att_global_data.asp |
| `id` and `class` attributes | https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id | https://www.w3schools.com/html/html_id.asp |
| `tabindex` attribute | https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/tabindex | https://www.w3schools.com/tags/att_global_tabindex.asp |
| Relative vs absolute URLs | https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/What_is_a_URL | https://www.w3schools.com/html/html_filepaths.asp |
| HTML entities | https://developer.mozilla.org/en-US/docs/Glossary/Entity | https://www.w3schools.com/html/html_entities.asp |
| HTML5 overview | https://developer.mozilla.org/en-US/docs/Web/HTML | https://www.w3schools.com/html/html5_intro.asp |

---

## CSS

| Topic | MDN (primary) | W3Schools (secondary) |
|---|---|---|
| CSS custom properties (design tokens) | https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties | https://www.w3schools.com/css/css3_variables.asp |
| CSS Grid layout | https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout | https://www.w3schools.com/css/css_grid.asp |
| CSS Grid — explicit placement | https://developer.mozilla.org/en-US/docs/Web/CSS/grid-column | https://www.w3schools.com/cssref/pr_grid-column.php |
| CSS Grid — `grid-template-columns` | https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-columns | https://www.w3schools.com/cssref/pr_grid-template-columns.php |
| CSS Grid — `gap` | https://developer.mozilla.org/en-US/docs/Web/CSS/gap | https://www.w3schools.com/cssref/css3_pr_gap.php |
| Flexbox | https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout | https://www.w3schools.com/css/css3_flexbox.asp |
| Flexbox — `align-items` | https://developer.mozilla.org/en-US/docs/Web/CSS/align-items | https://www.w3schools.com/cssref/css3_pr_align-items.php |
| Flexbox — `justify-content` | https://developer.mozilla.org/en-US/docs/Web/CSS/justify-content | https://www.w3schools.com/cssref/css3_pr_justify-content.php |
| `position` — fixed, absolute, relative, sticky | https://developer.mozilla.org/en-US/docs/Web/CSS/position | https://www.w3schools.com/css/css_positioning.asp |
| `z-index` and stacking context | https://developer.mozilla.org/en-US/docs/Web/CSS/z-index | https://www.w3schools.com/cssref/pr_pos_z-index.php |
| `transform` and `translateX` | https://developer.mozilla.org/en-US/docs/Web/CSS/transform | https://www.w3schools.com/cssref/css3_pr_transform.php |
| `transition` | https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions | https://www.w3schools.com/css/css3_transitions.asp |
| CSS animations and `@keyframes` | https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations | https://www.w3schools.com/css/css3_animations.asp |
| `@media` queries | https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries | https://www.w3schools.com/css/css3_mediaqueries.asp |
| `@media (prefers-reduced-motion)` | https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion | https://www.w3schools.com/cssref/css3_pr_mediaquery.php |
| `@media (prefers-color-scheme)` | https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme | https://www.w3schools.com/cssref/css3_pr_mediaquery.php |
| CSS specificity | https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity | https://www.w3schools.com/css/css_specificity.asp |
| CSS selectors reference | https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors | https://www.w3schools.com/cssref/css_selectors.php |
| `::before` and `::after` pseudo-elements | https://developer.mozilla.org/en-US/docs/Web/CSS/::before | https://www.w3schools.com/css/css_pseudo_elements.asp |
| `:hover`, `:focus`, `:active` pseudo-classes | https://developer.mozilla.org/en-US/docs/Web/CSS/:hover | https://www.w3schools.com/css/css_pseudo_classes.asp |
| `overflow` and scroll containers | https://developer.mozilla.org/en-US/docs/Web/CSS/overflow | https://www.w3schools.com/css/css_overflow.asp |
| `scrollbar-gutter` | https://developer.mozilla.org/en-US/docs/Web/CSS/scrollbar-gutter | https://www.w3schools.com/cssref/css_pr_scrollbar-gutter.php |
| `pointer-events` | https://developer.mozilla.org/en-US/docs/Web/CSS/pointer-events | https://www.w3schools.com/cssref/css3_pr_pointer-events.php |
| `min()`, `max()`, `clamp()` | https://developer.mozilla.org/en-US/docs/Web/CSS/min | https://www.w3schools.com/cssref/func_min.php |
| `inset` shorthand | https://developer.mozilla.org/en-US/docs/Web/CSS/inset | https://www.w3schools.com/cssref/css_pr_inset.php |
| `border-radius` | https://developer.mozilla.org/en-US/docs/Web/CSS/border-radius | https://www.w3schools.com/cssref/css3_pr_border-radius.php |
| `box-shadow` | https://developer.mozilla.org/en-US/docs/Web/CSS/box-shadow | https://www.w3schools.com/cssref/css3_pr_box-shadow.php |
| `background` and `linear-gradient` | https://developer.mozilla.org/en-US/docs/Web/CSS/background | https://www.w3schools.com/css/css3_gradients.asp |
| `opacity` | https://developer.mozilla.org/en-US/docs/Web/CSS/opacity | https://www.w3schools.com/cssref/css3_pr_opacity.php |
| `display` values | https://developer.mozilla.org/en-US/docs/Web/CSS/display | https://www.w3schools.com/cssref/pr_class_display.php |
| `width`, `height`, `min-width`, `max-width` | https://developer.mozilla.org/en-US/docs/Web/CSS/width | https://www.w3schools.com/cssref/pr_dim_width.php |
| `padding` and `margin` | https://developer.mozilla.org/en-US/docs/Web/CSS/padding | https://www.w3schools.com/css/css_padding.asp |
| `font-size`, `font-weight`, `line-height` | https://developer.mozilla.org/en-US/docs/Web/CSS/font-size | https://www.w3schools.com/css/css_font.asp |
| CSS colors and `rgba()` | https://developer.mozilla.org/en-US/docs/Web/CSS/color_value | https://www.w3schools.com/css/css_colors.asp |
| CSS units — `rem`, `em`, `vh`, `vw`, `px` | https://developer.mozilla.org/en-US/docs/Web/CSS/length | https://www.w3schools.com/cssref/css_units.php |
| CSS `calc()` | https://developer.mozilla.org/en-US/docs/Web/CSS/calc | https://www.w3schools.com/cssref/func_calc.php |
| `:root` and global scope | https://developer.mozilla.org/en-US/docs/Web/CSS/:root | https://www.w3schools.com/cssref/sel_root.php |
| `cursor` property | https://developer.mozilla.org/en-US/docs/Web/CSS/cursor | https://www.w3schools.com/cssref/pr_class_cursor.php |

---

## JavaScript (Browser)

| Topic | MDN (primary) | W3Schools (secondary) |
|---|---|---|
| ES modules (`import` / `export`) | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules | https://www.w3schools.com/js/js_modules.asp |
| `const`, `let`, `var` | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const | https://www.w3schools.com/js/js_variables.asp |
| Arrow functions | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions | https://www.w3schools.com/js/js_arrow_function.asp |
| Template literals | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals | https://www.w3schools.com/js/js_string_templates.asp |
| Array methods — `forEach`, `map`, `filter`, `find` | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array | https://www.w3schools.com/jsref/jsref_obj_array.asp |
| `Math.floor`, `Math.ceil`, `Math.round` | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math | https://www.w3schools.com/jsref/jsref_obj_math.asp |
| Destructuring assignment | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment | https://www.w3schools.com/js/js_destructuring.asp |
| Spread and rest operators | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax | https://www.w3schools.com/js/js_es6.asp |
| `try` / `catch` / `finally` | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch | https://www.w3schools.com/js/js_errors.asp |
| Promises and `async` / `await` | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise | https://www.w3schools.com/js/js_async.asp |
| Intersection Observer API | https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API | https://www.w3schools.com/jsref/api_observer_intersection.asp |
| `localStorage` | https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage | https://www.w3schools.com/jsref/prop_win_localstorage.asp |
| `sessionStorage` | https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage | https://www.w3schools.com/jsref/prop_win_sessionstorage.asp |
| `matchMedia` | https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia | https://www.w3schools.com/jsref/met_win_matchmedia.asp |
| DOM — `querySelector` / `querySelectorAll` | https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector | https://www.w3schools.com/jsref/met_document_queryselector.asp |
| DOM — `getElementById` | https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementById | https://www.w3schools.com/jsref/met_document_getelementbyid.asp |
| DOM — `createElement` and `append` | https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement | https://www.w3schools.com/jsref/met_document_createelement.asp |
| DOM — `innerHTML` | https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML | https://www.w3schools.com/jsref/prop_html_innerhtml.asp |
| `dataset` and `data-*` | https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset | https://www.w3schools.com/jsref/prop_node_dataset.asp |
| `classList` — `toggle`, `add`, `remove`, `contains` | https://developer.mozilla.org/en-US/docs/Web/API/Element/classList | https://www.w3schools.com/jsref/prop_element_classlist.asp |
| `setAttribute` / `getAttribute` / `removeAttribute` | https://developer.mozilla.org/en-US/docs/Web/API/Element/setAttribute | https://www.w3schools.com/jsref/met_element_setattribute.asp |
| `addEventListener` and event delegation | https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener | https://www.w3schools.com/js/js_htmldom_eventlistener.asp |
| `removeEventListener` | https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener | https://www.w3schools.com/jsref/met_element_removeeventlistener.asp |
| Mouse events — `click`, `mouseover` | https://developer.mozilla.org/en-US/docs/Web/API/MouseEvent | https://www.w3schools.com/jsref/obj_mouseevent.asp |
| Keyboard events — `keydown`, `key` values | https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/key | https://www.w3schools.com/jsref/event_key_key.asp |
| `focus()` and focus management | https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus | https://www.w3schools.com/jsref/met_html_focus.asp |
| `tabIndex` | https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/tabIndex | https://www.w3schools.com/jsref/prop_html_tabindex.asp |
| `scrollIntoView` | https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView | https://www.w3schools.com/jsref/met_element_scrollintoview.asp |
| `window.scrollY` / `scrollX` | https://developer.mozilla.org/en-US/docs/Web/API/Window/scrollY | https://www.w3schools.com/jsref/prop_win_scrolly.asp |
| `setTimeout` and `setInterval` | https://developer.mozilla.org/en-US/docs/Web/API/setTimeout | https://www.w3schools.com/jsref/met_win_settimeout.asp |
| `JSON.stringify` / `JSON.parse` | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON | https://www.w3schools.com/js/js_json.asp |
| `String` methods | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String | https://www.w3schools.com/jsref/jsref_obj_string.asp |
| `Number` methods | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number | https://www.w3schools.com/jsref/jsref_obj_number.asp |
| Ternary operator | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator | https://www.w3schools.com/js/js_comparisons.asp |
| Progressive enhancement | https://developer.mozilla.org/en-US/docs/Glossary/Progressive_Enhancement | https://www.w3schools.com/js/js_best_practices.asp |

---

## Accessibility

| Topic | Source | URL |
|---|---|---|
| WCAG 2.1 full guidelines | W3C | https://www.w3.org/TR/WCAG21/ |
| WCAG 2.1 quick reference | W3C | https://www.w3.org/WAI/WCAG21/quickref/ |
| ARIA roles reference | W3C | https://www.w3.org/TR/wai-aria-1.2/#role_definitions |
| ARIA `aria-expanded` | W3C | https://www.w3.org/TR/wai-aria-1.2/#aria-expanded |
| ARIA `aria-hidden` | W3C | https://www.w3.org/TR/wai-aria-1.2/#aria-hidden |
| ARIA `aria-label` | W3C | https://www.w3.org/TR/wai-aria-1.2/#aria-label |
| ARIA `aria-controls` | W3C | https://www.w3.org/TR/wai-aria-1.2/#aria-controls |
| ARIA Authoring Practices Guide (APG) | W3C | https://www.w3.org/WAI/ARIA/apg/ |
| Disclosure (show/hide) pattern | W3C APG | https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/ |
| Keyboard navigation patterns | W3C APG | https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/ |
| Focus management | W3C APG | https://www.w3.org/WAI/ARIA/apg/practices/focus-management/ |
| Accessible name and description | W3C | https://www.w3.org/TR/accname-1.2/ |
| Color contrast checker | WebAIM | https://webaim.org/resources/contrastchecker/ |
| ARIA in HTML intro | W3Schools | https://www.w3schools.com/accessibility/accessibility_aria.php |
| Accessibility overview | W3Schools | https://www.w3schools.com/accessibility/index.php |
| `prefers-reduced-motion` | MDN | https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion |

---

## Node.js and Express

| Topic | Source | URL |
|---|---|---|
| Node.js built-in test runner | Node.js docs | https://nodejs.org/api/test.html |
| Node.js `fs` module | Node.js docs | https://nodejs.org/api/fs.html |
| Node.js `path` module | Node.js docs | https://nodejs.org/api/path.html |
| Express — serving static files | Express docs | https://expressjs.com/en/starter/static-files.html |
| Express — routing | Express docs | https://expressjs.com/en/guide/routing.html |
| Express — error handling | Express docs | https://expressjs.com/en/guide/error-handling.html |
| `package.json` scripts | npm docs | https://docs.npmjs.com/cli/v10/using-npm/scripts |
| Node.js overview | W3Schools | https://www.w3schools.com/nodejs/default.asp |
| Node.js `http` module | W3Schools | https://www.w3schools.com/nodejs/nodejs_http.asp |
| npm intro | W3Schools | https://www.w3schools.com/nodejs/nodejs_npm.asp |

---

## Git and GitHub

| Topic | Source | URL |
|---|---|---|
| `.gitignore` patterns | Git docs | https://git-scm.com/docs/gitignore |
| Git commit conventions | Conventional Commits | https://www.conventionalcommits.org/en/v1.0.0/ |
| Git overview | W3Schools | https://www.w3schools.com/git/default.asp |
| Git `add`, `commit`, `push` | W3Schools | https://www.w3schools.com/git/git_staging_environment.asp |
| Git branching | W3Schools | https://www.w3schools.com/git/git_branch.asp |
| GitHub GraphQL API — forming calls | GitHub docs | https://docs.github.com/en/graphql/guides/forming-calls-with-graphql |
| GitHub GraphQL API — Explorer | GitHub docs | https://docs.github.com/en/graphql/overview/explorer |
| GitHub GraphQL API — contributionsCollection | GitHub docs | https://docs.github.com/en/graphql/reference/objects#contributionscollection |
| GitHub GraphQL API — authentication | GitHub docs | https://docs.github.com/en/graphql/guides/forming-calls-with-graphql#authenticating-with-graphql |
| GitHub Personal Access Tokens — creating | GitHub docs | https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens |
| GitHub Personal Access Tokens — scopes | GitHub docs | https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps |
| GitHub GraphQL API — rate and query limits | GitHub docs | https://docs.github.com/en/graphql/overview/rate-limits-and-query-limits-for-the-graphql-api |
| GitHub REST API — deprecation of password auth | GitHub docs | https://docs.github.com/en/rest/overview/other-authentication-methods |
| GitHub README badges | Shields.io | https://shields.io/ |
| GitHub activity graph | github-readme-activity-graph | https://github.com/Ashutosh00710/github-readme-activity-graph |
| GitHub stats cards | github-stats-alpha | https://github.com/bfy-tw/github-stats-alpha |
| Capsule render (banner) | capsule-render | https://github.com/kyechan99/capsule-render |
| Skill icons | skillicons.dev | https://skillicons.dev/ |

---

## Portfolio-Specific Internal Sources

These are repo files that act as reference sources during a session.
Read the matching file before proposing changes to the area it covers.

| Area | File |
|---|---|
| Owner identity, skills, and verified facts | `Github-Readme.md` |
| Project context and portfolio positioning | `docs/codex/project-context.md` |
| Floating card pattern — CSS, JS, ARIA, animation | `FLOATING-CARD.md` |
| Serpentine timeline pattern — CSS, JS, placement | `Timeline.md` |
| Session state and last recorded decision | `orchestration/state.md` |
| Manual smoke test steps | `tests/manual/smoke-test.md` |
| Scope boundaries | `governance/policies/scope-control.md` |
| Frontend specialist rules | `agents/specialist/frontend-agent.md` |
| QA specialist rules | `agents/specialist/qa-agent.md` |
| Backend specialist rules | `agents/specialist/backend-agent.md` |
| Security specialist rules | `agents/specialist/security-agent.md` |
| Orchestrator workflow | `agents/orchestrator/workflow.md` |

---

## Source Priority Rules

When sources conflict, use this order:

1. Repository owner and owner-approved repository rules — for project decisions, content truth, portfolio facts, and acceptance
2. Internal repo files listed above — for this project's established decisions and patterns
3. W3C specifications (WCAG, ARIA, HTML spec) — for standards and accessibility
4. MDN Web Docs — for precise browser API behavior, CSS properties, and edge cases
5. Official package documentation (Express, Node.js, npm, GitHub) — for runtime and API behavior
6. W3Schools — for quick syntax reference and beginner-friendly examples when primary sources are unclear

**W3Schools is a valid secondary source.** Use it for readable examples and quick lookups.
If W3Schools and MDN disagree on behavior, trust MDN.

Never use the following as primary sources:

- Stack Overflow answers — verify against an official source before applying
- AI-generated summaries outside this session — verify against an official source
