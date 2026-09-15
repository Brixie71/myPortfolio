# Portfolio Project Map

```text
Browser
  -> public/index.html and public/*.html
  -> public/css/{main,components,pages}.css
  -> public/js/{main,navigation,sections,theme,contributions,github-contributions}.js

Express
  -> server.js
  -> static files from public/
  -> GET /api/github/contributions
  -> lib/github-contributions.js
  -> GitHub GraphQL API through a server-only token

Validation
  -> test/portfolio.test.js
  -> test/instructions.test.js
  -> tests/manual/smoke-test.md

Operating guidance
  -> AGENTS.md / CODEX.md / CONTEXT.md / CONTEXT-LOAD.md
  -> agents/ / governance/ / orchestration/ / prompts/ / evals/
  -> .agents/skills/design-engineer-web-ui/
  -> docs/codex/ and docs/superpowers/
```

## Ownership

| Area | Responsibility |
|---|---|
| `public/index.html` | homepage structure and verified profile content |
| `public/resume.html` | web resume |
| `public/projects/` | project and QA case-study pages |
| `public/css/main.css` | tokens, global layout, navigation, theme panel |
| `public/css/components.css` | reusable cards and component styling |
| `public/css/pages.css` | page and section-specific layouts |
| `public/js/` | browser interaction modules |
| `server.js` | static serving, testable startup, and approved GitHub proxy route |
| `lib/github-contributions.js` | GitHub GraphQL requests, normalization, safe errors, and cache |
| `test/` | automated regression contract |
