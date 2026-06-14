const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql";
const CACHE_DURATION_MS = 24 * 60 * 60 * 1000;
const PUBLIC_ERROR_MESSAGE = "Live data is currently unavailable.";

const CONTRIBUTION_YEARS_QUERY = `
  query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionYears
      }
    }
  }
`;

const CONTRIBUTION_CALENDAR_QUERY = `
  query($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

function createGitHubContributionsService({
  token = process.env.GITHUB_TOKEN,
  fetchImpl = globalThis.fetch,
  now = Date.now,
  logger = console,
} = {}) {
  let cache = {
    data: null,
    fetchedAt: null,
  };

  async function getContributions() {
    const requestTime = now();

    if (cache.data && requestTime - cache.fetchedAt < CACHE_DURATION_MS) {
      return successResult(cache.data, cache.fetchedAt, "HIT", { cached: true });
    }

    if (!token) {
      return errorResult(503, "GITHUB_TOKEN_UNAVAILABLE");
    }

    try {
      const requestDate = new Date(requestTime);
      const yearsPayload = await requestGraphQL(fetchImpl, token, {
        query: CONTRIBUTION_YEARS_QUERY,
        variables: { login: "Brixie71" },
      });
      const contributionYears =
        yearsPayload.data?.user?.contributionsCollection?.contributionYears;

      if (!Array.isArray(contributionYears)) {
        throw new Error("GitHub returned invalid contribution years");
      }

      const years = [];

      for (const year of [...new Set(contributionYears)].sort((a, b) => b - a)) {
        const calendarPayload = await requestGraphQL(fetchImpl, token, {
          query: CONTRIBUTION_CALENDAR_QUERY,
          variables: buildYearVariables(year, requestDate),
        });
        const calendar = normalizeCalendar(
          calendarPayload.data?.user?.contributionsCollection?.contributionCalendar,
        );

        if (calendar.totalContributions > 0) {
          years.push({
            year,
            ...calendar,
          });
        }
      }

      const data = { years };

      cache = {
        data,
        fetchedAt: requestTime,
      };

      return successResult(data, requestTime, "MISS", { cached: false });
    } catch (_error) {
      logger.warn("GitHub contribution data could not be refreshed.");

      if (cache.data) {
        return successResult(cache.data, cache.fetchedAt, "STALE", {
          cached: true,
          stale: true,
        });
      }

      return errorResult(502, "GITHUB_UPSTREAM_UNAVAILABLE");
    }
  }

  return {
    getContributions,
  };
}

function buildYearVariables(year, requestDate) {
  return {
    login: "Brixie71",
    from: `${year}-01-01T00:00:00.000Z`,
    to:
      year === requestDate.getUTCFullYear()
        ? requestDate.toISOString()
        : `${year}-12-31T23:59:59.999Z`,
  };
}

async function requestGraphQL(fetchImpl, token, body) {
  const response = await fetchImpl(GITHUB_GRAPHQL_URL, {
    method: "POST",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "Brixie71-portfolio",
    },
    body: JSON.stringify(body),
  });
  const payload = await response.json();

  if (!response.ok || payload.errors?.length) {
    throw new Error("GitHub contribution request failed");
  }

  return payload;
}

function normalizeCalendar(calendar) {
  if (!calendar || !Array.isArray(calendar.weeks)) {
    throw new Error("GitHub returned an invalid contribution calendar");
  }

  return {
    totalContributions: Number(calendar.totalContributions) || 0,
    weeks: calendar.weeks.map((week) => ({
      days: (week.contributionDays ?? []).map((day) => ({
        date: day.date,
        count: Number(day.contributionCount) || 0,
        level: day.contributionLevel,
      })),
    })),
  };
}

function successResult(data, fetchedAt, cacheStatus, extra) {
  return {
    status: 200,
    cacheStatus,
    body: {
      success: true,
      fetchedAt: new Date(fetchedAt).toISOString(),
      data,
      ...extra,
    },
  };
}

function errorResult(status, code) {
  return {
    status,
    cacheStatus: "MISS",
    body: {
      success: false,
      error: PUBLIC_ERROR_MESSAGE,
      code,
    },
  };
}

module.exports = {
  CACHE_DURATION_MS,
  createGitHubContributionsService,
};
