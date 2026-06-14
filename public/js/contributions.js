const contributionRange = {
  start: "2025-06-01",
  end: "2026-06-02",
};

const contributionActivity = Object.freeze({
  "2025-06-07": { count: 2, level: 1 },
  "2025-11-15": { count: 1, level: 1 },
  "2025-11-16": { count: 3, level: 1 },
  "2025-11-30": { count: 1, level: 1 },
  "2025-12-01": { count: 3, level: 1 },
  "2025-12-02": { count: 2, level: 1 },
  "2025-12-10": { count: 4, level: 1 },
  "2025-12-12": { count: 3, level: 1 },
  "2025-12-31": { count: 1, level: 1 },
  "2026-01-03": { count: 1, level: 1 },
  "2026-01-04": { count: 2, level: 1 },
  "2026-01-09": { count: 1, level: 1 },
  "2026-01-11": { count: 9, level: 2 },
  "2026-01-12": { count: 16, level: 3 },
  "2026-01-13": { count: 17, level: 3 },
  "2026-01-14": { count: 27, level: 4 },
  "2026-01-15": { count: 3, level: 1 },
  "2026-01-16": { count: 3, level: 1 },
  "2026-01-19": { count: 1, level: 1 },
  "2026-01-26": { count: 6, level: 1 },
  "2026-01-27": { count: 10, level: 2 },
  "2026-01-28": { count: 9, level: 2 },
  "2026-01-31": { count: 3, level: 1 },
  "2026-02-05": { count: 4, level: 1 },
  "2026-02-06": { count: 7, level: 2 },
  "2026-02-09": { count: 1, level: 1 },
  "2026-02-13": { count: 3, level: 1 },
  "2026-02-17": { count: 7, level: 2 },
  "2026-02-18": { count: 2, level: 1 },
  "2026-02-23": { count: 1, level: 1 },
  "2026-02-24": { count: 2, level: 1 },
  "2026-02-25": { count: 3, level: 1 },
  "2026-02-26": { count: 1, level: 1 },
  "2026-03-01": { count: 1, level: 1 },
  "2026-03-02": { count: 1, level: 1 },
  "2026-03-03": { count: 2, level: 1 },
  "2026-03-04": { count: 3, level: 1 },
  "2026-04-07": { count: 1, level: 1 },
  "2026-04-10": { count: 1, level: 1 },
  "2026-05-17": { count: 1, level: 1 },
  "2026-05-19": { count: 1, level: 1 },
  "2026-05-20": { count: 1, level: 1 },
  "2026-05-22": { count: 3, level: 1 },
  "2026-05-24": { count: 4, level: 1 },
  "2026-05-25": { count: 2, level: 1 },
  "2026-05-27": { count: 1, level: 1 },
  "2026-05-29": { count: 1, level: 1 },
  "2026-05-30": { count: 2, level: 1 },
  "2026-05-31": { count: 1, level: 1 },
  "2026-06-01": { count: 7, level: 2 },
  "2026-06-02": { count: 3, level: 1 },
});

const monthFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  timeZone: "UTC",
});

const monthYearFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const longDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

const contributionLevelMap = Object.freeze({
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
});

export function initContributionCalendar(yearlyData = null) {
  const contributionYears = document.querySelector("[data-contribution-years]");

  if (!contributionYears) {
    return;
  }

  if (Array.isArray(yearlyData)) {
    renderContributionYears(contributionYears, yearlyData);
    return;
  }

  const contributionShell = contributionYears.querySelector("[data-contribution-calendar]");

  if (contributionShell) {
    renderContributionCalendar(contributionShell, buildContributionDays());
  }
}

function renderContributionYears(contributionYears, yearlyData) {
  const fallbackShell = contributionYears.querySelector("[data-contribution-calendar]");

  if (!fallbackShell || yearlyData.length === 0) {
    return;
  }

  const fragment = document.createDocumentFragment();

  yearlyData.forEach((yearData) => {
    const year = Number(yearData.year);
    const contributionYear = document.createElement("article");
    contributionYear.className = "contribution-year";
    contributionYear.setAttribute("data-contribution-year", String(year));

    const heading = document.createElement("h3");
    heading.className = "contribution-year-title";
    heading.textContent = String(year);

    const contributionShell = fallbackShell.cloneNode(true);
    contributionShell.removeAttribute("data-reveal");
    contributionShell.querySelectorAll("[data-reveal]").forEach((element) => {
      element.removeAttribute("data-reveal");
    });

    const label = contributionShell.querySelector(".panel-label");
    const copy = contributionShell.querySelector(".contribution-summary-copy");
    const grid = contributionShell.querySelector("[data-contribution-grid]");

    if (label) {
      label.textContent = `${year} Activity`;
    }

    if (copy) {
      copy.textContent = `Public GitHub contribution activity recorded during ${year}.`;
    }

    if (grid) {
      grid.setAttribute("aria-label", `GitHub contribution calendar for ${year}`);
    }

    contributionYear.append(heading, contributionShell);
    fragment.append(contributionYear);
    renderContributionCalendar(contributionShell, buildLiveContributionDays(yearData));
  });

  contributionYears.replaceChildren(fragment);
}

function renderContributionCalendar(contributionShell, contributionDays) {
  const contributionGrid = contributionShell.querySelector("[data-contribution-grid]");
  const contributionMonths = contributionShell.querySelector("[data-contribution-months]");
  const contributionViewport = contributionShell.querySelector(".contribution-viewport");

  if (!contributionGrid || !contributionMonths || !contributionViewport) {
    return;
  }

  if (contributionDays.length === 0) {
    return;
  }

  renderContributionGrid(contributionGrid, contributionDays);
  renderMonthLabels(contributionMonths, contributionDays);
  populateContributionSummary(contributionShell, contributionDays);

  if (contributionViewport.dataset.wheelScrollEnabled !== "true") {
    enableContributionWheelScroll(contributionViewport);
    contributionViewport.dataset.wheelScrollEnabled = "true";
  }
}

function buildContributionDays() {
  const startDate = parseIsoDate(contributionRange.start);
  const endDate = parseIsoDate(contributionRange.end);
  const days = [];

  for (
    let currentDate = startDate, dayIndex = 0;
    currentDate <= endDate;
    currentDate = addUtcDays(currentDate, 1), dayIndex += 1
  ) {
    const isoDate = formatIsoDate(currentDate);
    const activity = contributionActivity[isoDate] ?? { count: 0, level: 0 };

    days.push({
      date: isoDate,
      count: activity.count,
      level: activity.level,
      weekIndex: Math.floor(dayIndex / 7),
    });
  }

  return days;
}

function buildLiveContributionDays(liveData) {
  return (liveData.weeks ?? []).flatMap((week, weekIndex) =>
    (week.days ?? []).map((day) => ({
      date: day.date,
      count: Number(day.count) || 0,
      level: contributionLevelMap[day.level] ?? 0,
      weekIndex,
    })),
  );
}

function renderContributionGrid(contributionGrid, contributionDays) {
  contributionGrid.textContent = "";
  contributionGrid.style.setProperty(
    "--contribution-columns",
    String(Math.ceil(contributionDays.length / 7)),
  );

  const fragment = document.createDocumentFragment();

  contributionDays.forEach((day) => {
    const contributionCell = document.createElement("span");
    contributionCell.className = "contribution-cell";
    contributionCell.dataset.level = String(day.level);
    contributionCell.title = buildContributionTooltip(day);
    contributionCell.setAttribute("aria-hidden", "true");
    fragment.append(contributionCell);
  });

  contributionGrid.append(fragment);
}

function renderMonthLabels(contributionMonths, contributionDays) {
  contributionMonths.textContent = "";
  contributionMonths.style.setProperty(
    "--contribution-columns",
    String(Math.ceil(contributionDays.length / 7)),
  );

  const fragment = document.createDocumentFragment();
  const seenMonths = new Set();

  contributionDays.forEach((day) => {
    const currentDate = parseIsoDate(day.date);
    const monthKey = `${currentDate.getUTCFullYear()}-${String(currentDate.getUTCMonth() + 1).padStart(2, "0")}`;

    if (seenMonths.has(monthKey)) {
      return;
    }

    seenMonths.add(monthKey);

    const monthLabel = document.createElement("span");
    monthLabel.textContent = monthFormatter.format(currentDate);
    monthLabel.style.gridColumnStart = String(day.weekIndex + 1);
    fragment.append(monthLabel);
  });

  contributionMonths.append(fragment);
}

function populateContributionSummary(contributionShell, contributionDays) {
  const activeDays = contributionDays.filter((day) => day.count > 0);
  const totalContributions = activeDays.reduce((total, day) => total + day.count, 0);
  const rangeStart = contributionDays[0]?.date ?? contributionRange.start;
  const rangeEnd = contributionDays.at(-1)?.date ?? contributionRange.end;
  const peakDay = activeDays.reduce(
    (bestDay, currentDay) => (currentDay.count > bestDay.count ? currentDay : bestDay),
    activeDays[0] ?? { count: 0, date: rangeStart },
  );

  setContributionText(
    contributionShell,
    "[data-contribution-range]",
    `${monthYearFormatter.format(parseIsoDate(rangeStart))} - ${monthYearFormatter.format(parseIsoDate(rangeEnd))}`,
  );
  setContributionText(
    contributionShell,
    "[data-contribution-active-days]",
    String(activeDays.length),
  );
  setContributionText(
    contributionShell,
    "[data-contribution-total]",
    String(totalContributions),
  );
  setContributionText(
    contributionShell,
    "[data-contribution-peak]",
    peakDay.count > 0
      ? `${peakDay.count} on ${longDateFormatter.format(parseIsoDate(peakDay.date))}`
      : "No active days yet",
  );
}

function enableContributionWheelScroll(contributionViewport) {
  contributionViewport.addEventListener(
    "wheel",
    (event) => {
      const scrollDelta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;

      if (scrollDelta === 0 || contributionViewport.scrollWidth <= contributionViewport.clientWidth) {
        return;
      }

      contributionViewport.scrollLeft += scrollDelta;
      event.preventDefault();
    },
    { passive: false },
  );
}

function setContributionText(contributionShell, selector, value) {
  const target = contributionShell.querySelector(selector);

  if (target) {
    target.textContent = value;
  }
}

function buildContributionTooltip(day) {
  const formattedDate = longDateFormatter.format(parseIsoDate(day.date));

  if (day.count === 0) {
    return `No contributions on ${formattedDate}.`;
  }

  const contributionLabel = day.count === 1 ? "contribution" : "contributions";
  return `${day.count} ${contributionLabel} on ${formattedDate}.`;
}

function parseIsoDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

function formatIsoDate(date) {
  return date.toISOString().slice(0, 10);
}

function addUtcDays(date, daysToAdd) {
  const nextDate = new Date(date);
  nextDate.setUTCDate(nextDate.getUTCDate() + daysToAdd);
  return nextDate;
}
