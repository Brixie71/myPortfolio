# Project State

## Stable Facts

- Product: Jhon Brix Brion personal portfolio.
- Positioning: QA-first and recruiter-friendly, with supporting backend/application development context.
- Application type: Express-served multi-page website with one approved GitHub proxy route.
- Runtime: Node.js CommonJS.
- Package manager: npm with `package-lock.json`.
- Source: `public/`, `server.js`, and `lib/github-contributions.js`.
- Tests: `test/*.test.js` using `node --test`.
- Local URL: `http://127.0.0.1:3000/`.
- Deployment target: not recorded.

## Commands

- Install: `npm install`
- Test: `npm test`
- Development: `npm start`
- Lint: not configured
- Type check: not configured
- Production build: not configured; Express serves static source directly
- E2E/accessibility automation: not configured

## Content Constraints

- Never invent professional claims or QA evidence.
- Keep QA as the primary identity.
- Treat `Github-Readme.md` as reference, not automatic canonical copy.
- Clearly label planned content and placeholders.

## Last Verified State

- Automated tests cover server behavior, contribution states, content provenance, relative paths,
  theme focus, heading hierarchy, layout, education flow, and portfolio structure.
- `Github-Readme.md` is restored as the owner profile reference and contact surfaces use the
  owner-approved LinkedIn URL.
- The repository-local `.agents/skills/design-engineer-web-ui` skill is valid.
- Desktop homepage and resume browser captures passed visual inspection on 2026-07-24.
- Exact `390x844` browser metrics remain pending because the local Edge CDP probe did not complete.
- Current changes are implemented and awaiting owner/SQA acceptance.
