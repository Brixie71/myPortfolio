const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const projectRoot = path.resolve(__dirname, "..");
const publicDir = path.join(projectRoot, "public");

function getHtmlFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      return getHtmlFiles(fullPath);
    }

    return entry.name.endsWith(".html") ? [fullPath] : [];
  });
}

test("server exports app/startServer and does not hardcode a LAN hostname", () => {
  const serverModule = require("../server");
  const source = fs.readFileSync(path.join(projectRoot, "server.js"), "utf8");

  assert.equal(typeof serverModule.app, "function");
  assert.equal(typeof serverModule.startServer, "function");
  assert.doesNotMatch(source, /192\.168\./);
});

test("all local HTML asset and page references resolve to files", () => {
  const localReferencePattern = /\b(?:href|src)="([^"#?]+)"/g;

  getHtmlFiles(publicDir).forEach((htmlPath) => {
    const html = fs.readFileSync(htmlPath, "utf8");

    for (const [, reference] of html.matchAll(localReferencePattern)) {
      if (
        reference.startsWith("http://") ||
        reference.startsWith("https://") ||
        reference.startsWith("mailto:") ||
        reference.startsWith("tel:")
      ) {
        continue;
      }

      const resolvedPath = path.resolve(path.dirname(htmlPath), reference);
      assert.ok(
        fs.existsSync(resolvedPath),
        `${path.relative(projectRoot, htmlPath)} references missing file ${reference}`,
      );
    }
  });
});

test("homepage includes a custom GitHub contribution calendar section", () => {
  const html = fs.readFileSync(path.join(publicDir, "index.html"), "utf8");
  const mainJs = fs.readFileSync(path.join(projectRoot, "public/js/main.js"), "utf8");
  const githubContributionsJs = fs.readFileSync(
    path.join(projectRoot, "public/js/github-contributions.js"),
    "utf8",
  );
  const contributionJs = fs.readFileSync(
    path.join(projectRoot, "public/js/contributions.js"),
    "utf8",
  );
  const pageCss = fs.readFileSync(
    path.join(projectRoot, "public/css/pages.css"),
    "utf8",
  );

  assert.match(html, /<section class="content-band" id="github-activity">[\s\S]*?<p class="eyebrow">GitHub Activity Snapshot<\/p>[\s\S]*?<h2>Want to see my GitHub Contributions\?\.<\/h2>[\s\S]*?<div class="github-contributions-control"[^>]*data-github-contributions-control[\s\S]*?<button class="button button-primary" type="button" data-github-contributions-load>\s*Load Live GitHub Activity\s*<\/button>[\s\S]*?<div class="contribution-years" data-contribution-years><\/div>/);
  assert.doesNotMatch(html, /data-contribution-calendar/);
  assert.doesNotMatch(html, /<div class="contribution-grid"/);
  assert.doesNotMatch(html, /<ul class="contribution-legend"/);
  assert.doesNotMatch(mainJs, /initContributionCalendar\(\);/);
  assert.match(githubContributionsJs, /import \{\s*initContributionCalendar\s*\} from "\.\/contributions\.js";/);
  assert.match(githubContributionsJs, /initContributionCalendar\(result\.data\.years\);/);
  assert.match(contributionJs, /function createContributionCalendar/);
  assert.match(contributionJs, /function createContributionLegend/);
  assert.match(contributionJs, /function renderContributionGrid/);
  assert.match(contributionJs, /function renderMonthLabels/);
  assert.match(
    pageCss,
    /\.contribution-viewport\s*\{[^}]*overflow-x:\s*auto;[^}]*scrollbar-width:\s*none;[^}]*-ms-overflow-style:\s*none;[^}]*\}\s*\.contribution-viewport::?-webkit-scrollbar\s*\{[^}]*display:\s*none;/s,
  );
  assert.match(
    contributionJs,
    /const contributionViewport = contributionShell\.querySelector\("\.contribution-viewport"\);[\s\S]*enableContributionWheelScroll\(contributionViewport\);/s,
  );
  assert.match(
    contributionJs,
    /function enableContributionWheelScroll\(contributionViewport\)/,
  );
  assert.match(contributionJs, /contributionViewport\.addEventListener\(\s*"wheel",/);
  assert.match(contributionJs, /passive:\s*false/);
  assert.match(contributionJs, /const scrollDelta = Math\.abs\(event\.deltaX\) > Math\.abs\(event\.deltaY\) \? event\.deltaX : event\.deltaY;/);
  assert.match(
    contributionJs,
    /contributionViewport\.scrollLeft \+= scrollDelta;/,
  );
  assert.match(contributionJs, /event\.preventDefault\(\);/);
});

test("GitHub activity is identified as a dated snapshot", () => {
  const html = fs.readFileSync(path.join(publicDir, "index.html"), "utf8");

  assert.match(html, /GitHub Activity Snapshot/i);
  assert.match(html, /Want to see my GitHub Contributions/i);
});

test("reveal effects are enabled only after JavaScript initialization", () => {
  const html = fs.readFileSync(path.join(publicDir, "index.html"), "utf8");
  const mainJs = fs.readFileSync(path.join(publicDir, "js/main.js"), "utf8");
  const mainCss = fs.readFileSync(path.join(publicDir, "css/main.css"), "utf8");
  const sectionsJs = fs.readFileSync(path.join(publicDir, "js/sections.js"), "utf8");

  assert.match(html, /document\.documentElement\.classList\.add\("js"\)/);
  assert.match(mainJs, /document\.documentElement\.classList\.add\("js"\)/);
  assert.match(mainCss, /\.js \[data-reveal\]\s*\{[^}]*opacity:\s*0;/s);
  assert.doesNotMatch(mainCss, /(?:^|\n)\[data-reveal\]\s*\{[^}]*opacity:\s*0;/s);
  assert.match(sectionsJs, /typeof IntersectionObserver !== "function"/);
  assert.match(sectionsJs, /classList\.add\("is-visible"\)/);
});

test("homepage is QA-first and links to project detail pages", () => {
  const html = fs.readFileSync(path.join(publicDir, "index.html"), "utf8");

  assert.match(html, /QA Engineer|Software QA Analyst/i);
  assert.match(html, /Selected Projects/i);
  assert.match(html, /Education/i);
  assert.match(html, /projects\/java-desktop-project\.html/i);
  assert.match(html, /projects\/object-detection-thesis\.html/i);
  assert.match(html, /projects\/qa-case-studies\.html/i);
  assert.match(html, /resume\.html/i);
  assert.match(html, /Tech Exposure/i);
  assert.match(html, /qa-case-study-template\.html/i);
});

test("homepage uses a dedicated top anchor instead of anchoring to the sticky header", () => {
  const html = fs.readFileSync(path.join(publicDir, "index.html"), "utf8");

  assert.match(
    html,
    /<body>\s*<div id="top" aria-hidden="true"><\/div>\s*<header class="site-header">/s,
  );
  assert.match(html, /<a class="brand" href="#top">Portfolio<\/a>/);
  assert.match(html, /<a href="#top" class="text-link">Back to top<\/a>/);
  assert.doesNotMatch(html, /<header class="site-header" id="top">/);
});

test("homepage reflects verified profile details from Github-Readme reference", () => {
  const html = fs.readFileSync(path.join(publicDir, "index.html"), "utf8");

  assert.match(html, /Central Luzon, Philippines/i);
  assert.match(html, /jbb7102\.work@gmail\.com/i);
  assert.match(html, /https:\/\/github\.com\/Brixie71/i);
  assert.match(html, /https:\/\/facebook\.com\/jbb\.7102/i);
  assert.match(html, /Junior Backend Developer/i);
  assert.match(html, /Internet of Things|IoT|Arduino/i);
  assert.match(html, /PostgreSQL/i);
  assert.match(html, /Vue/i);
  assert.doesNotMatch(html, /\bSample\b/i);
});

test("html files use portable relative asset paths", () => {
  const htmlFiles = [
    "public/index.html",
    "public/projects/java-desktop-project.html",
    "public/projects/object-detection-thesis.html",
    "public/projects/qa-case-studies.html",
  ];

  htmlFiles.forEach((relativePath) => {
    const html = fs.readFileSync(path.join(projectRoot, relativePath), "utf8");

    assert.doesNotMatch(
      html,
      /(href|src)="\/(css|js|assets|projects)\//i,
      `${relativePath} should use relative paths for local file compatibility`,
    );
  });
});

test("structured asset, css, and js files exist", () => {
  const expectedPaths = [
    "public/assets/images",
    "public/assets/files/jhon-brix-brion-resume.txt",
    "public/assets/files/qa-case-study-template.md",
    "public/css/main.css",
    "public/css/components.css",
    "public/css/pages.css",
    "public/js/main.js",
    "public/js/contributions.js",
    "public/js/navigation.js",
    "public/js/sections.js",
    "public/resume.html",
    "public/projects/java-desktop-project.html",
    "public/projects/object-detection-thesis.html",
    "public/projects/qa-case-study-template.html",
    "public/projects/qa-case-studies.html",
  ];

  expectedPaths.forEach((relativePath) => {
    const fullPath = path.join(projectRoot, relativePath);
    assert.ok(fs.existsSync(fullPath), `${relativePath} should exist`);
  });
});

test("qa case study template scaffold includes practical sections", () => {
  const html = fs.readFileSync(
    path.join(projectRoot, "public/projects/qa-case-study-template.html"),
    "utf8",
  );
  const markdownTemplate = fs.readFileSync(
    path.join(projectRoot, "public/assets/files/qa-case-study-template.md"),
    "utf8",
  );

  assert.match(html, /System Under Test/i);
  assert.match(html, /Scope and Objectives/i);
  assert.match(html, /Test Cases/i);
  assert.match(html, /Defects Found/i);
  assert.match(html, /Severity and Priority/i);
  assert.match(html, /Lessons Learned/i);

  assert.match(markdownTemplate, /# QA Case Study Title/i);
  assert.match(markdownTemplate, /## System Under Test/i);
  assert.match(markdownTemplate, /## Defects Found/i);
});

test("section h2 headings use the revised professional copy", () => {
  const homeHtml = fs.readFileSync(path.join(projectRoot, "public/index.html"), "utf8");
  const resumeHtml = fs.readFileSync(path.join(projectRoot, "public/resume.html"), "utf8");

  [
    "Quality assurance first, development context always.",
    "Experience that connects the Team!",
    "Core skills built through real work experience and technical documentation.",
    "Technical exposure grouped by how it supports testing, delivery, and product understanding.",
    "Selected work that supports a QA-first profile with practical development context.",
    "A Computer Science laid the foundation for Better Quality Assurance and Technical Understanding.",
    "Open to QA, backend, and quality-focused conversations.",
  ].forEach((heading) => {
    assert.match(homeHtml, new RegExp(heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  });

  [
    "A QA-first profile supported by hands-on development context.",
    "Technical exposure organized for readability and practical hiring relevance.",
    "Computer Science training with application, testing, and systems context.",
  ].forEach((heading) => {
    assert.match(resumeHtml, new RegExp(heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  });
});

test("public pages do not contain patch marker residue", () => {
  const htmlFiles = [
    "public/index.html",
    "public/resume.html",
    "public/projects/java-desktop-project.html",
    "public/projects/object-detection-thesis.html",
    "public/projects/qa-case-studies.html",
    "public/projects/qa-case-study-template.html",
  ];

  htmlFiles.forEach((relativePath) => {
    const html = fs.readFileSync(path.join(projectRoot, relativePath), "utf8");
    assert.doesNotMatch(html, /\*\*\* (Add|Update|Delete) File:/, `${relativePath} contains patch residue`);
  });
});

test("long-form text blocks use justified alignment", () => {
  const componentCss = fs.readFileSync(
    path.join(projectRoot, "public/css/components.css"),
    "utf8",
  );
  const pageCss = fs.readFileSync(
    path.join(projectRoot, "public/css/pages.css"),
    "utf8",
  );

  assert.match(
    pageCss,
    /\.hero-role,\s*\.hero-support,\s*\.summary-copy p\s*\{[^}]*text-align:\s*justify;/s,
  );
  assert.match(
    componentCss,
    /\.project-copy p,\s*\.timeline-card p,\s*\.contact-card p\s*\{[^}]*text-align:\s*justify;/s,
  );
});

test("homepage media and section reveals use performance-oriented loading and rendering hints", () => {
  const html = fs.readFileSync(path.join(projectRoot, "public/index.html"), "utf8");
  const mainCss = fs.readFileSync(
    path.join(projectRoot, "public/css/main.css"),
    "utf8",
  );
  const sectionsJs = fs.readFileSync(
    path.join(projectRoot, "public/js/sections.js"),
    "utf8",
  );

  assert.match(
    html,
    /<img\s+[^>]*src="\.\/assets\/images\/[^"]+"[^>]*alt="Jhon Brix Brion in formal attire"[^>]*class="portrait portrait-hero"[^>]*width="980"[^>]*height="1225"[^>]*loading="eager"[^>]*decoding="async"[^>]*fetchpriority="high"[^>]*>/s,
  );
  assert.match(
    html,
    /<img\s+[^>]*src="\.\/assets\/images\/[^"]+"[^>]*alt="Jhon Brix Brion in university attire"[^>]*class="project-image"[^>]*width="720"[^>]*height="450"[^>]*loading="lazy"[^>]*decoding="async"[^>]*>/s,
  );
  assert.match(
    html,
    /<img\s+[^>]*src="\.\/assets\/images\/[^"]+"[^>]*alt="Jhon Brix Brion in formal attire"[^>]*class="project-image"[^>]*width="720"[^>]*height="450"[^>]*loading="lazy"[^>]*decoding="async"[^>]*>/s,
  );
  assert.match(
    mainCss,
    /main\s*>\s*section:not\(#home\)\s*\{[^}]*content-visibility:\s*auto;[^}]*contain-intrinsic-size:\s*auto\s+900px;/s,
  );
  assert.match(
    mainCss,
    /\[data-reveal\]\s*\{[^}]*transform:\s*translateY\(10px\);[^}]*transition:\s*opacity\s+0\.24s\s+ease-out,\s*transform\s+0\.24s\s+ease-out;/s,
  );
  assert.match(
    sectionsJs,
    /new IntersectionObserver\(\s*\(entries\)\s*=>[\s\S]*?\{\s*threshold:\s*0\.01,\s*rootMargin:\s*"0px 0px 10% 0px",/s,
  );
});

test("hero portrait avoids cover-cropping the full-body image", () => {
  const pageCss = fs.readFileSync(
    path.join(projectRoot, "public/css/pages.css"),
    "utf8",
  );

  assert.match(
    pageCss,
    /\.hero-visual\s*\{[^}]*display:\s*flex;[^}]*align-items:\s*flex-start;[^}]*justify-content:\s*center;[^}]*\}/s,
  );
  assert.match(
    pageCss,
    /\.portrait-hero\s*\{[^}]*width:\s*100%;[^}]*height:\s*auto;[^}]*max-height:\s*min\(78vh,\s*46rem\);[^}]*aspect-ratio:\s*auto;[^}]*object-fit:\s*contain;[^}]*\}/s,
  );
  assert.doesNotMatch(
    pageCss,
    /\.portrait-hero\s*\{[^}]*aspect-ratio:\s*4\s*\/\s*5;/s,
  );
});

test("project images preserve the complete image inside consistent frames", () => {
  const componentCss = fs.readFileSync(
    path.join(projectRoot, "public/css/components.css"),
    "utf8",
  );

  assert.match(
    componentCss,
    /\.project-image\s*\{[^}]*width:\s*100%;[^}]*aspect-ratio:\s*16\s*\/\s*10;[^}]*object-fit:\s*contain;[^}]*background:\s*var\(--surface-strong\);/s,
  );
  assert.doesNotMatch(
    componentCss,
    /\.project-image\s*\{[^}]*object-fit:\s*cover;/s,
  );
});

test("homepage section headings share a full-width compact treatment", () => {
  const homeHtml = fs.readFileSync(path.join(projectRoot, "public/index.html"), "utf8");
  const mainCss = fs.readFileSync(
    path.join(projectRoot, "public/css/main.css"),
    "utf8",
  );
  const pageCss = fs.readFileSync(
    path.join(projectRoot, "public/css/pages.css"),
    "utf8",
  );

  assert.match(
    mainCss,
    /\.section-heading\s*\{[^}]*width:\s*100%;[^}]*max-width:\s*none;[^}]*margin-bottom:\s*2rem;/s,
  );
  assert.match(
    mainCss,
    /\.section-heading h1,\s*\.section-heading h2\s*\{[^}]*font-size:\s*clamp\(2rem,\s*5vw,\s*3\.35rem\);/s,
  );
  assert.match(
    pageCss,
    /\.education-title\s*\{[^}]*font-size:\s*clamp\(2rem,\s*5vw,\s*3\.35rem\);/s,
  );
  assert.doesNotMatch(pageCss, /\.education-title\s*\{[^}]*4\.25rem/s);

  [
    "summary",
    "experience",
    "skills",
    "tech-exposure",
    "projects",
    "github-activity",
    "contact",
  ].forEach((sectionId) => {
    assert.match(
      homeHtml,
      new RegExp(
        `<section[^>]*id="${sectionId}"[\\s\\S]*?<div class="section-heading"`,
      ),
    );
  });
});

test("shared styles provide fluid spacing and overflow-safe typography", () => {
  const mainCss = fs.readFileSync(
    path.join(projectRoot, "public/css/main.css"),
    "utf8",
  );
  const componentCss = fs.readFileSync(
    path.join(projectRoot, "public/css/components.css"),
    "utf8",
  );

  assert.match(
    mainCss,
    /\.container\s*\{[^}]*width:\s*min\(var\(--content-max\),\s*calc\(100%\s*-\s*clamp\([^;]+\)\)\);/s,
  );
  assert.match(
    mainCss,
    /\.content-band,\s*\.hero-band\s*\{[^}]*padding:\s*clamp\(/s,
  );
  assert.match(
    mainCss,
    /\.section-heading h1,\s*\.section-heading h2\s*\{[^}]*font-size:\s*clamp\(/s,
  );
  assert.match(
    mainCss,
    /overflow-wrap:\s*anywhere;/,
  );
  assert.match(
    componentCss,
    /@media\s*\(max-width:\s*480px\)[\s\S]*?padding:\s*1rem;/,
  );
});

test("secondary-page navigation remains available on narrow screens", () => {
  const mainCss = fs.readFileSync(
    path.join(projectRoot, "public/css/main.css"),
    "utf8",
  );

  assert.match(
    mainCss,
    /@media\s*\(max-width:\s*820px\)[\s\S]*?\.menu-button\s*\+\s*\.site-nav\s*\{[\s\S]*?display:\s*none;/,
  );
  assert.doesNotMatch(
    mainCss,
    /@media\s*\(max-width:\s*820px\)[\s\S]*?(?<!\+ )\.site-nav\s*\{[\s\S]*?display:\s*none;/,
  );
  assert.match(
    mainCss,
    /@media\s*\(max-width:\s*820px\)[\s\S]*?\.header-shell\s*>\s*\.site-nav\s*\{[\s\S]*?flex-wrap:\s*wrap;/,
  );
});

test("responsive grids collapse through tablet and phone layouts", () => {
  const pageCss = fs.readFileSync(
    path.join(projectRoot, "public/css/pages.css"),
    "utf8",
  );

  assert.match(
    pageCss,
    /@media\s*\(max-width:\s*1080px\)[\s\S]*?grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\);/,
  );
  assert.match(
    pageCss,
    /@media\s*\(max-width:\s*700px\)[\s\S]*?grid-template-columns:\s*1fr;/,
  );
  assert.match(
    pageCss,
    /@media\s*\(max-width:\s*480px\)[\s\S]*?\.hero-facts\s*span\s*\{[\s\S]*?width:\s*100%;/,
  );
});

test("offscreen section lifecycle observer rollback keeps only section-level containment", () => {
  const mainCss = fs.readFileSync(
    path.join(projectRoot, "public/css/main.css"),
    "utf8",
  );
  const componentCss = fs.readFileSync(
    path.join(projectRoot, "public/css/components.css"),
    "utf8",
  );
  const sectionsJs = fs.readFileSync(
    path.join(projectRoot, "public/js/sections.js"),
    "utf8",
  );

  assert.match(
    mainCss,
    /main\s*>\s*section:not\(#home\)\s*\{[^}]*content-visibility:\s*auto;[^}]*contain-intrinsic-size:\s*auto\s+900px;/s,
  );
  assert.doesNotMatch(
    mainCss,
    /\.summary-panel,\s*\.experience-card,\s*\.skill-group,\s*\.project-card,\s*\.timeline-card,\s*\.contact-card\s*\{[^}]*content-visibility:\s*auto;[^}]*contain-intrinsic-size:\s*auto\s+320px;/s,
  );
  assert.doesNotMatch(
    componentCss,
    /#education:not\(\.is-in-view\)\s+\.education-card--exit-right::after|#education:not\(\.is-in-view\)\s+\.education-card--exit-left::after|#education:not\(\.is-in-view\)\s+\.education-card--exit-down::after/,
  );
  assert.doesNotMatch(
    sectionsJs,
    /const lifecycleObserver = new IntersectionObserver|classList\.toggle\("is-in-view"|lifecycleObserver\.observe\(section\)/,
  );
});

test("tile sections use a shared three-column grid and uniform title sizing", () => {
  const componentCss = fs.readFileSync(
    path.join(projectRoot, "public/css/components.css"),
    "utf8",
  );
  const pageCss = fs.readFileSync(
    path.join(projectRoot, "public/css/pages.css"),
    "utf8",
  );

  assert.match(
    pageCss,
    /\.skill-groups,\s*\.experience-grid,\s*\.project-grid,\s*\.contact-grid\s*\{[^}]*display:\s*grid;[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\);[^}]*gap:\s*clamp\(1rem,\s*3vw,\s*1\.5rem\);[^}]*align-items:\s*stretch;/s,
  );
  assert.match(
    pageCss,
    /@media \(max-width:\s*1080px\)\s*\{[\s\S]*?\.experience-grid,\s*\.skill-groups,\s*\.project-grid,\s*\.contact-grid\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\);/s,
  );
  assert.match(
    pageCss,
    /@media \(max-width:\s*700px\)\s*\{[\s\S]*?\.hero-grid,\s*\.experience-grid,\s*\.skill-groups,\s*\.project-grid,\s*\.contact-grid\s*\{[^}]*grid-template-columns:\s*1fr;/s,
  );
  assert.match(
    componentCss,
    /\.skill-group h3,\s*\.project-card h3,[\s\S]*?\.contact-card h3\s*\{[^}]*font-size:\s*clamp\(1\.35rem,\s*2vw,\s*1\.6rem\);[^}]*line-height:\s*1\.2;/s,
  );
  assert.match(componentCss, /\.experience-card h2,/);
  assert.match(componentCss, /\.timeline-card h2,/);
  assert.match(componentCss, /\.contact-card h2,/);
});

test("education section uses a single-column heading and a static serpentine education grid", () => {
  const html = fs.readFileSync(path.join(projectRoot, "public/index.html"), "utf8");
  const pageCss = fs.readFileSync(
    path.join(projectRoot, "public/css/pages.css"),
    "utf8",
  );
  const componentCss = fs.readFileSync(
    path.join(projectRoot, "public/css/components.css"),
    "utf8",
  );
  const sectionsJs = fs.readFileSync(
    path.join(projectRoot, "public/js/sections.js"),
    "utf8",
  );

  assert.match(
    html,
    /<section class="content-band section-alt" id="education">[\s\S]*?<div class="container education-layout">[\s\S]*?<p class="eyebrow education-eyebrow"[^>]*>Education<\/p>[\s\S]*?<h2 class="education-title"[^>]*>\s*A Computer Science laid the foundation for Better Quality Assurance and Technical Understanding\.\s*<\/h2>[\s\S]*?<div class="education-card-track"[^>]*>[\s\S]*?<article class="timeline-card education-card"[^>]*>/,
  );
  assert.match(
    pageCss,
    /\.education-card-track\s*\{[^}]*--education-track-gap:\s*5rem;[^}]*--education-row-gap:\s*4rem;[^}]*display:\s*grid;[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\);[^}]*gap:\s*var\(--education-row-gap\)\s+var\(--education-track-gap\);[^}]*align-items:\s*stretch;[^}]*overflow:\s*visible;/s,
  );
  assert.match(
    pageCss,
    /\.education-title\s*\{[^}]*width:\s*100%;[^}]*max-width:\s*100%;/s,
  );
  assert.match(
    pageCss,
    /\.education-card\s*\{[^}]*width:\s*100%;[^}]*max-width:\s*none;[^}]*min-width:\s*0;[^}]*grid-column:\s*var\(--education-grid-column,\s*auto\);[^}]*grid-row:\s*var\(--education-grid-row,\s*auto\);/s,
  );
  assert.match(
    pageCss,
    /@media \(max-width:\s*1024px\)\s*\{[\s\S]*?\.education-card-track\s*\{[^}]*--education-row-gap:\s*5rem;[^}]*grid-template-columns:\s*1fr;[^}]*gap:\s*var\(--education-row-gap\);/s,
  );
  assert.match(
    pageCss,
    /@media \(max-width:\s*1024px\)\s*\{[\s\S]*?\.education-card\s*\{[^}]*grid-column:\s*auto;[^}]*grid-row:\s*auto;/s,
  );
  assert.match(
    componentCss,
    /\.education-card--entry-left::before\s*\{[\s\S]*top:\s*50%;[\s\S]*left:\s*0;[\s\S]*transform:\s*translate\(-50%,\s*-50%\)\s*scale\(0\.55\)/s,
  );
  assert.match(componentCss, /@keyframes education-connector-flow-horizontal/);
  assert.match(componentCss, /@keyframes education-connector-flow-horizontal-reverse/);
  assert.match(componentCss, /@keyframes education-connector-flow-vertical/);
  assert.match(componentCss, /@keyframes education-node-pulse/);
  assert.match(
    componentCss,
    /\.education-card--entry-right::before\s*\{[\s\S]*top:\s*50%;[\s\S]*left:\s*100%;[\s\S]*transform:\s*translate\(50%,\s*-50%\)\s*scale\(0\.55\)/s,
  );
  assert.match(
    componentCss,
    /\.education-card--entry-top::before\s*\{[\s\S]*top:\s*0;[\s\S]*left:\s*50%;[\s\S]*transform:\s*translate\(-50%,\s*-50%\)\s*scale\(0\.55\)/s,
  );
  assert.match(
    componentCss,
    /\.education-card--exit-right::after\s*\{[\s\S]*top:\s*50%;[\s\S]*left:\s*100%;[\s\S]*width:\s*var\(--education-track-gap\);[\s\S]*background-color:\s*var\(--accent\);[\s\S]*animation:\s*education-connector-flow-horizontal\s+2\.6s\s+linear\s+infinite;/s,
  );
  assert.match(
    componentCss,
    /\.education-card--exit-left::after\s*\{[\s\S]*top:\s*50%;[\s\S]*right:\s*100%;[\s\S]*width:\s*var\(--education-track-gap\);[\s\S]*background-color:\s*var\(--accent\);[\s\S]*animation:\s*education-connector-flow-horizontal-reverse\s+2\.6s\s+linear\s+infinite;/s,
  );
  assert.match(
    componentCss,
    /\.education-card--exit-down::after\s*\{[\s\S]*top:\s*100%;[\s\S]*left:\s*50%;[\s\S]*width:\s*2px;[\s\S]*height:\s*var\(--education-row-gap\);[\s\S]*background-color:\s*var\(--accent\);[\s\S]*animation:\s*education-connector-flow-vertical\s+2\.6s\s+linear\s+infinite;/s,
  );
  assert.match(
    componentCss,
    /@media \(max-width:\s*1024px\)\s*\{[\s\S]*?\.education-card:not\(:first-child\)::before\s*\{[\s\S]*top:\s*0;[\s\S]*left:\s*50%;[\s\S]*transform:\s*translate\(-50%,\s*-50%\)\s*scale\(0\.55\)/s,
  );
  assert.match(
    componentCss,
    /@media \(max-width:\s*1024px\)\s*\{[\s\S]*?\.education-card:not\(:last-child\)::after\s*\{[\s\S]*top:\s*100%;[\s\S]*left:\s*50%;[\s\S]*width:\s*2px;[\s\S]*height:\s*var\(--education-row-gap\);[\s\S]*background-color:\s*var\(--accent\);[\s\S]*animation:\s*education-connector-flow-vertical\s+2\.6s\s+linear\s+infinite;/s,
  );
  assert.match(
    componentCss,
    /\.education-card\.is-visible\.education-card--entry-left::before,\s*\.education-card\.is-visible\.education-card--entry-right::before,\s*\.education-card\.is-visible\.education-card--entry-top::before\s*\{[\s\S]*animation:\s*education-node-pulse\s+2\.6s\s+ease-out\s+infinite;/s,
  );
  assert.match(
    componentCss,
    /\.education-card--terminal\s*\{[\s\S]*border-color:\s*var\(--accent\);[\s\S]*background:\s*linear-gradient\([\s\S]*var\(--surface-elevated\);[\s\S]*box-shadow:\s*0 0 0 1px var\(--focus-ring\),\s*var\(--shadow\);/s,
  );
  assert.match(
    componentCss,
    /\.education-card--terminal\s+\.timeline-year\s*\{[\s\S]*color:\s*var\(--accent-strong\);[\s\S]*font-weight:\s*700;/s,
  );
  assert.match(
    componentCss,
    /\.education-card--terminal\s+h3\s*\{[\s\S]*color:\s*var\(--accent-strong\);/s,
  );
  assert.match(
    sectionsJs,
    /const educationTrack = document\.querySelector\("\.education-card-track"\);[\s\S]*const educationCards = \[\.\.\.educationTrack\.querySelectorAll\("\.education-card"\)\];[\s\S]*const cardsPerRow = 3;/s,
  );
  assert.match(
    sectionsJs,
    /const connectorClasses = \[[\s\S]*"education-card--entry-left"[\s\S]*"education-card--entry-right"[\s\S]*"education-card--entry-top"[\s\S]*"education-card--exit-right"[\s\S]*"education-card--exit-left"[\s\S]*"education-card--exit-down"[\s\S]*\];[\s\S]*const stateClasses = \["education-card--terminal"\];/s,
  );
  assert.match(
    sectionsJs,
    /const sequence = educationCards\.map\(\(_, index\) => index\);/,
  );
  assert.match(
    sectionsJs,
    /const position = getEducationPosition\(cardIndex,\s*cardsPerRow\);[\s\S]*card\.style\.setProperty\("--education-grid-column",\s*String\(position\.column\)\);[\s\S]*card\.style\.setProperty\("--education-grid-row",\s*String\(position\.row\)\);/s,
  );
  assert.match(
    sectionsJs,
    /educationCards\.forEach\(\(card\) => \{[\s\S]*card\.classList\.remove\(\.\.\.connectorClasses,\s*\.\.\.stateClasses\);[\s\S]*\}\);[\s\S]*const terminalCard = educationCards\.at\(-1\);[\s\S]*terminalCard\?\.classList\.add\("education-card--terminal"\);/s,
  );
  assert.match(
    sectionsJs,
    /card\.classList\.add\(`education-card--entry-\$\{entryDirection\}`\);[\s\S]*card\.classList\.add\(`education-card--exit-\$\{exitDirection\}`\);/s,
  );
  assert.match(
    sectionsJs,
    /function getEducationPosition\(cardIndex,\s*cardsPerRow\)\s*\{[\s\S]*const rowIndex = Math\.floor\(cardIndex \/ cardsPerRow\);[\s\S]*const columnIndex = cardIndex % cardsPerRow;[\s\S]*const visualColumn = rowIndex % 2 === 0 \? columnIndex \+ 1 : cardsPerRow - columnIndex;[\s\S]*return \{[\s\S]*row:\s*rowIndex \+ 1,[\s\S]*column:\s*visualColumn,[\s\S]*\};[\s\S]*\}/s,
  );
  assert.match(
    sectionsJs,
    /const previousPosition = getEducationPosition\(previousIndex,\s*cardsPerRow\);[\s\S]*const currentPosition = getEducationPosition\(currentIndex,\s*cardsPerRow\);[\s\S]*return currentPosition\.column > previousPosition\.column \? "left" : "right";/s,
  );
  assert.match(
    sectionsJs,
    /const currentPosition = getEducationPosition\(currentIndex,\s*cardsPerRow\);[\s\S]*const nextPosition = getEducationPosition\(nextIndex,\s*cardsPerRow\);[\s\S]*return nextPosition\.column > currentPosition\.column \? "right" : "left";/s,
  );
  assert.doesNotMatch(
    pageCss,
    /\.education-card-track\s*\{[^}]*overflow-x:\s*auto|\.education-card-track\s*\{[^}]*cursor:\s*grab|\.education-card-track\s*\{[^}]*-webkit-mask-image:\s*linear-gradient|\.education-card-track\s*\{[^}]*mask-image:\s*linear-gradient/s,
  );
  assert.doesNotMatch(
    pageCss,
    /\.education-card-track\.is-dragging\s*\{/,
  );
  assert.doesNotMatch(
    sectionsJs,
    /initEducationCarousel|pointerdown|pointermove|scrollLeft|wheel|is-dragging|matchMedia/,
  );
  assert.doesNotMatch(
    sectionsJs,
    /educationTrack\.addEventListener\(/,
  );
  assert.doesNotMatch(
    componentCss,
    /\.education-card:not\(:last-child\)::after\s*\{[\s\S]*left:\s*100%;[\s\S]*width:\s*var\(--education-track-gap\);/s,
  );
});

test("server serves the homepage and a project detail page", async (t) => {
  const { startServer } = require("../server");
  const server = await startServer({ port: 0 });

  t.after(() => {
    server.close();
  });

  const { port } = server.address();

  const homeResponse = await fetch(`http://127.0.0.1:${port}/`);
  const homeHtml = await homeResponse.text();

  assert.equal(homeResponse.status, 200);
  assert.match(homeResponse.headers.get("content-type") || "", /text\/html/i);
  assert.match(homeHtml, /Software QA Analyst|QA Engineer/i);

  const projectResponse = await fetch(
    `http://127.0.0.1:${port}/projects/java-desktop-project.html`,
  );

  assert.equal(projectResponse.status, 200);
});

test("public pages include shared theme bootstrap and runtime script", () => {
  const htmlFiles = [
    "public/index.html",
    "public/resume.html",
    "public/projects/java-desktop-project.html",
    "public/projects/object-detection-thesis.html",
    "public/projects/qa-case-studies.html",
    "public/projects/qa-case-study-template.html",
  ];

  htmlFiles.forEach((relativePath) => {
    const html = fs.readFileSync(path.join(projectRoot, relativePath), "utf8");

    assert.match(
      html,
      /localStorage\.getItem\("portfolio-theme"\)/,
      `${relativePath} should include the theme bootstrap`,
    );
    assert.match(
      html,
      /<script type="module" src="(?:\.\/|\.\.\/)js\/main\.js"><\/script>/i,
      `${relativePath} should load the shared runtime`,
    );
  });
});

test("theme initialization does not move focus before user interaction", () => {
  const themeJs = fs.readFileSync(path.join(publicDir, "js/theme.js"), "utf8");

  assert.match(themeJs, /function setPanelOpen\(panel, isOpen, restoreFocus = true\)/);
  assert.match(themeJs, /if \(restoreFocus\) \{\s*handle\.focus\(\);\s*\}/s);
  assert.match(themeJs, /setPanelOpen\(panel, false, false\)/);
});

test("all public pages use sequential heading levels", () => {
  const htmlFiles = getHtmlFiles(publicDir);

  htmlFiles.forEach((filePath) => {
    const html = fs.readFileSync(filePath, "utf8");
    const levels = [...html.matchAll(/<h([1-6])\b/gi)].map((match) => Number(match[1]));

    levels.forEach((level, index) => {
      if (index === 0) {
        assert.equal(level, 1, `${path.relative(projectRoot, filePath)} should start with h1`);
        return;
      }

      assert.ok(
        level <= levels[index - 1] + 1,
        `${path.relative(projectRoot, filePath)} jumps from h${levels[index - 1]} to h${level}`,
      );
    });
  });
});

test("profile reference and public contact surfaces use verified owner data", () => {
  const profileReference = fs.readFileSync(path.join(projectRoot, "Github-Readme.md"), "utf8");
  const homepage = fs.readFileSync(path.join(publicDir, "index.html"), "utf8");
  const resume = fs.readFileSync(path.join(publicDir, "resume.html"), "utf8");
  const textResume = fs.readFileSync(
    path.join(publicDir, "assets/files/jhon-brix-brion-resume.txt"),
    "utf8",
  );
  const linkedInUrl = "https://www.linkedin.com/in/jhon-brix-brion-573126290/";

  assert.match(profileReference, /^# Jhon Brix G\. Brion/m);
  assert.match(profileReference, /Software Quality Assurance Analyst/);
  assert.match(profileReference, /Central Luzon, Philippines/);
  assert.doesNotMatch(profileReference, /^# Timeline\.md/m);
  assert.match(homepage, new RegExp(linkedInUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.match(resume, new RegExp(linkedInUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.match(textResume, new RegExp(linkedInUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
});

test("theme runtime and compact panel styles are defined", () => {
  const mainJs = fs.readFileSync(path.join(projectRoot, "public/js/main.js"), "utf8");
  const themeJs = fs.readFileSync(path.join(projectRoot, "public/js/theme.js"), "utf8");
  const mainCss = fs.readFileSync(path.join(projectRoot, "public/css/main.css"), "utf8");

  assert.ok(
    fs.existsSync(path.join(projectRoot, "public/js/theme.js")),
    "public/js/theme.js should exist",
  );
  assert.match(mainJs, /import\s+\{\s*initTheme\s*\}\s+from\s+"\.\/theme\.js";/);
  assert.match(mainJs, /initTheme\(\);/);
  assert.match(themeJs, /class="theme-card"/);
  assert.match(themeJs, /class="theme-handle"/);
  assert.match(themeJs, /class="theme-mode-button"/);
  assert.match(themeJs, />Theme</);
  assert.match(themeJs, /&lt;/);
  assert.match(themeJs, /class="theme-handle"[\s\S]*class="theme-card-body"/);
  assert.doesNotMatch(themeJs, /class="theme-switch"/);
  assert.doesNotMatch(themeJs, /class="theme-backdrop"/);
  assert.match(mainCss, /:root\[data-theme="dark"\]/);
  assert.match(mainCss, /\.theme-card\b/);
  assert.match(mainCss, /\.theme-handle\b/);
  assert.match(mainCss, /\.theme-mode-button\b/);
  assert.match(mainCss, /\.theme-card\s*\{[^}]*display:\s*flex;[^}]*align-items:\s*center;[^}]*width:\s*calc\(var\(--theme-panel-width\)\s*\+\s*var\(--theme-handle-width\)\);/s);
  assert.match(mainCss, /\.theme-card\s*\{[^}]*transform:\s*translateX\(var\(--theme-panel-width\)\);/s);
  assert.match(mainCss, /\.theme-card-body\s*\{[^}]*width:\s*var\(--theme-panel-width\);/s);
  assert.match(mainCss, /\.theme-card-body\s*\{[^}]*align-self:\s*flex-end;/s);
  assert.match(mainCss, /--theme-handle-width:\s*2\.35rem/);
  assert.match(mainCss, /--theme-panel-width:\s*min\(36\.5vw,\s*19\.45rem\)/);
  assert.match(mainCss, /--theme-panel-offset:\s*max\(10vh,\s*1\.5rem\)/);
  assert.match(mainCss, /\.theme-card\s*\{[^}]*bottom:\s*var\(--theme-panel-offset\);/s);
  assert.match(mainCss, /\.theme-handle\s*\{[^}]*height:\s*var\(--theme-handle-width\);[^}]*font-size:\s*1\.125rem;/s);
  assert.match(mainCss, /\.theme-card-title\s*\{[^}]*font-size:\s*1\.06rem;/s);
  assert.match(mainCss, /\.theme-mode-button\s*\{[^}]*min-height:\s*2\.45rem;[^}]*padding:\s*0\.65rem\s+0\.8rem;/s);
  assert.match(mainCss, /\.theme-card-body\s*\{[^}]*max-height:\s*calc\(100vh\s*-\s*\(var\(--theme-panel-offset\)\s*\*\s*2\)\);/s);
  assert.match(mainCss, /\.theme-card-body\s*\{[^}]*overflow-y:\s*auto;/s);
  assert.doesNotMatch(mainCss, /\.theme-handle\s*\{[^}]*box-shadow:/s);
  assert.doesNotMatch(mainCss, /\.theme-card-body\s*\{[^}]*box-shadow:/s);
  assert.doesNotMatch(mainCss, /\.theme-card-body\s*\{[^}]*visibility:\s*hidden;/s);
  assert.doesNotMatch(mainCss, /\.theme-card-body\s*\{[^}]*opacity:\s*0;/s);
  assert.match(mainCss, /right:\s*0;/);
});
