const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const projectRoot = path.resolve(__dirname, "..");

test("npm start loads an optional root .env file", () => {
  const packageJson = JSON.parse(
    fs.readFileSync(path.join(projectRoot, "package.json"), "utf8"),
  );

  assert.equal(
    packageJson.scripts.start,
    "node --env-file-if-exists=.env server.js",
  );
});

function jsonResponse(body, { status = 200 } = {}) {
  return {
    ok: status >= 200 && status < 300,
    status,
    async json() {
      return body;
    },
  };
}

test("service returns a safe missing-token error without calling GitHub", async () => {
  const { createGitHubContributionsService } = require("../lib/github-contributions");
  let fetchCalls = 0;
  const service = createGitHubContributionsService({
    token: "",
    fetchImpl: async () => {
      fetchCalls += 1;
    },
  });

  const result = await service.getContributions();

  assert.equal(fetchCalls, 0);
  assert.deepEqual(result, {
    status: 503,
    cacheStatus: "MISS",
    body: {
      success: false,
      error: "Live data is currently unavailable.",
      code: "GITHUB_TOKEN_UNAVAILABLE",
    },
  });
});

test("service discovers contribution years, returns active years newest first, and caches for 24 hours", async () => {
  const { createGitHubContributionsService } = require("../lib/github-contributions");
  let now = Date.parse("2026-06-13T00:00:00.000Z");
  const requestBodies = [];
  const service = createGitHubContributionsService({
    token: "test-token",
    now: () => now,
    fetchImpl: async (_url, options) => {
      requestBodies.push(JSON.parse(options.body));
      assert.equal(options.headers.Authorization, "Bearer test-token");
      assert.doesNotMatch(JSON.stringify(options.body), /test-token/);

      if (requestBodies.length === 1) {
        return jsonResponse({
          data: {
            user: {
              contributionsCollection: {
                contributionYears: [2024, 2026, 2025],
              },
            },
          },
        });
      }

      const year = Number(requestBodies.at(-1).variables.from.slice(0, 4));
      return jsonResponse({
        data: {
          user: {
            contributionsCollection: {
              contributionCalendar: {
                totalContributions: year === 2025 ? 0 : year - 2022,
                weeks:
                  year === 2025
                    ? []
                    : [
                        {
                          contributionDays: [
                            {
                              date: `${year}-01-01`,
                              contributionCount: year - 2022,
                              contributionLevel: "SECOND_QUARTILE",
                            },
                          ],
                        },
                      ],
              },
            },
          },
        },
      });
    },
  });

  const fresh = await service.getContributions();
  now += 23 * 60 * 60 * 1000;
  const cached = await service.getContributions();

  assert.equal(requestBodies.length, 4);
  assert.match(requestBodies[0].query, /contributionYears/);
  assert.deepEqual(
    requestBodies.slice(1).map((request) => request.variables),
    [
      {
        login: "Brixie71",
        from: "2026-01-01T00:00:00.000Z",
        to: "2026-06-13T00:00:00.000Z",
      },
      {
        login: "Brixie71",
        from: "2025-01-01T00:00:00.000Z",
        to: "2025-12-31T23:59:59.999Z",
      },
      {
        login: "Brixie71",
        from: "2024-01-01T00:00:00.000Z",
        to: "2024-12-31T23:59:59.999Z",
      },
    ],
  );
  assert.equal(fresh.status, 200);
  assert.equal(fresh.cacheStatus, "MISS");
  assert.equal(fresh.body.cached, false);
  assert.deepEqual(fresh.body.data, {
    years: [
      {
        year: 2026,
        totalContributions: 4,
        weeks: [
          {
            days: [
              {
                date: "2026-01-01",
                count: 4,
                level: "SECOND_QUARTILE",
              },
            ],
          },
        ],
      },
      {
        year: 2024,
        totalContributions: 2,
        weeks: [
          {
            days: [
              {
                date: "2024-01-01",
                count: 2,
                level: "SECOND_QUARTILE",
              },
            ],
          },
        ],
      },
    ],
  });
  assert.equal(cached.status, 200);
  assert.equal(cached.cacheStatus, "HIT");
  assert.equal(cached.body.cached, true);
});

test("service refreshes at 24 hours and serves stale data when GitHub is unavailable", async () => {
  const { createGitHubContributionsService } = require("../lib/github-contributions");
  let now = Date.parse("2026-06-13T00:00:00.000Z");
  let fail = false;
  let requestCount = 0;
  const service = createGitHubContributionsService({
    token: "test-token",
    now: () => now,
    fetchImpl: async () => {
      if (fail) {
        throw new Error("network unavailable");
      }

      requestCount += 1;
      if (requestCount === 1) {
        return jsonResponse({
          data: {
            user: {
              contributionsCollection: {
                contributionYears: [2026],
              },
            },
          },
        });
      }

      return jsonResponse({
        data: {
          user: {
            contributionsCollection: {
              contributionCalendar: {
                totalContributions: 1,
                weeks: [],
              },
            },
          },
        },
      });
    },
    logger: { warn() {} },
  });

  await service.getContributions();
  now += 24 * 60 * 60 * 1000;
  fail = true;
  const stale = await service.getContributions();

  assert.equal(stale.status, 200);
  assert.equal(stale.cacheStatus, "STALE");
  assert.equal(stale.body.cached, true);
  assert.equal(stale.body.stale, true);
  assert.equal(stale.body.data.years[0].totalContributions, 1);
});

test("service returns a safe error when GitHub rejects the request and no cache exists", async () => {
  const { createGitHubContributionsService } = require("../lib/github-contributions");
  const service = createGitHubContributionsService({
    token: "test-token",
    fetchImpl: async () => jsonResponse({ message: "Bad credentials" }, { status: 401 }),
    logger: { warn() {} },
  });

  const result = await service.getContributions();

  assert.equal(result.status, 502);
  assert.equal(result.body.success, false);
  assert.equal(result.body.error, "Live data is currently unavailable.");
  assert.doesNotMatch(JSON.stringify(result), /test-token|Bad credentials/);
});

test("Express route returns the service result and cache header", async (t) => {
  const { createApp } = require("../server");
  const app = createApp({
    contributionsService: {
      async getContributions() {
        return {
          status: 200,
          cacheStatus: "HIT",
          body: { success: true, cached: true, data: { totalContributions: 0, weeks: [] } },
        };
      },
    },
  });
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  t.after(() => server.close());

  const address = server.address();
  const response = await fetch(`http://127.0.0.1:${address.port}/api/github/contributions`);

  assert.equal(response.status, 200);
  assert.equal(response.headers.get("x-cache"), "HIT");
  assert.equal((await response.json()).success, true);
});

test("frontend contract renders stacked yearly calendars without duplicating cell logic", () => {
  const html = fs.readFileSync(path.join(projectRoot, "public/index.html"), "utf8");
  const renderer = fs.readFileSync(path.join(projectRoot, "public/js/contributions.js"), "utf8");
  const liveModule = fs.readFileSync(
    path.join(projectRoot, "public/js/github-contributions.js"),
    "utf8",
  );
  const componentCss = fs.readFileSync(
    path.join(projectRoot, "public/css/components.css"),
    "utf8",
  );
  const pageCss = fs.readFileSync(
    path.join(projectRoot, "public/css/pages.css"),
    "utf8",
  );

  assert.match(html, /data-github-contributions-control/);
  assert.match(html, /data-contribution-years/);
  assert.match(html, /Load Live GitHub Activity/);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /js\/github-contributions\.js/);
  assert.doesNotMatch(html, /data-contribution-calendar/);
  assert.doesNotMatch(html, /<div class="contribution-grid"/);
  assert.match(renderer, /export function initContributionCalendar\(yearlyData/);
  assert.match(renderer, /className = "contribution-year-card"/);
  assert.match(renderer, /setAttribute\("data-reveal", ""\)/);
  assert.match(renderer, /classList\.add\("is-visible"\)/);
  assert.match(renderer, /createYearMetrics/);
  assert.match(renderer, /createContributionLegend/);
  assert.match(renderer, /data-contribution-year/);
  assert.doesNotMatch(renderer, /cloneNode\(true\)/);
  assert.match(renderer, /SECOND_QUARTILE/);
  assert.match(liveModule, /fetch\("\/api\/github\/contributions"/);
  assert.match(liveModule, /initContributionCalendar\(result\.data\.years\)/);
  assert.doesNotMatch(liveModule, /createElement\("span"\)/);
  assert.doesNotMatch(liveModule, /Showing the last saved snapshot/);
  assert.match(
    renderer,
    /if \(yearlyData\.length === 0\) \{\s*contributionYears\.replaceChildren\(\);\s*return;/s,
  );
  assert.match(pageCss, /\.contribution-years\s*\{[^}]*display:\s*grid;[^}]*gap:/s);
  assert.match(pageCss, /--contribution-row-gap:/);
  assert.match(componentCss, /\.contribution-year-card\s*\{[^}]*min-width:\s*0;/s);
  assert.match(componentCss, /\.contribution-year-card\s*\{[^}]*text-align:\s*center;/s);
  assert.match(componentCss, /\.contribution-year-card:not\(:last-child\)::before\s*\{/);
  assert.match(componentCss, /\.contribution-year-card\.is-visible:not\(:last-child\)::before\s*\{/);
  assert.match(componentCss, /animation:\s*contribution-connector-flow-up\s+2\.6s\s+linear\s+infinite;/);
  assert.match(componentCss, /\.contribution-year-card:not\(:last-child\)::after\s*\{[^}]*bottom:\s*0;/s);
  assert.match(componentCss, /\.contribution-year-card\.is-visible:not\(:last-child\)::after\s*\{/);
  assert.match(componentCss, /animation:\s*contribution-node-pulse\s+2\.6s\s+ease-out\s+infinite;/);
  assert.match(componentCss, /contribution-connector-flow-up/);
  assert.match(componentCss, /contribution-node-pulse/);
  assert.match(componentCss, /\.contribution-metrics div\s*\{[^}]*justify-items:\s*center;/s);
  assert.match(componentCss, /\.contribution-year-calendar\s*\{[^}]*justify-self:\s*center;/s);
  assert.match(componentCss, /\.contribution-year-title\s*\{/);
});
