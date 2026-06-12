# Portfolio Browser Smoke Test

## Start

```powershell
npm start
```

Open `http://127.0.0.1:3000/`.

## Desktop

Test near 1440x900:

- hero and navigation;
- summary, experience, skills, projects, GitHub activity, education, and contact;
- theme drawer and persistence;
- contribution-calendar horizontal scrolling;
- resume and project-page links;
- browser console and failed requests.

## Mobile

Test near 390x844:

- menu open, close, and anchor navigation;
- readable text without horizontal page overflow;
- single-column cards and education flow;
- theme drawer remains reachable;
- contact and download links remain usable.

## Accessibility

- Navigate interactive controls by keyboard.
- Confirm visible focus and meaningful labels.
- Verify reduced-motion behavior when enabled.
- Confirm images retain useful alternative text.

Record browser, viewport, workflow, result, and any checks not run.
