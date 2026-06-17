export function initSections() {
  const revealItems = document.querySelectorAll("[data-reveal]");
  const navLinks = document.querySelectorAll(".site-nav a");
  const sections = document.querySelectorAll("main section[id]");

  if (revealItems.length > 0) {
    if (typeof IntersectionObserver !== "function") {
      revealItems.forEach((item) => {
        item.classList.add("is-visible");
      });
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.01,
          rootMargin: "0px 0px 10% 0px",
        },
      );

      revealItems.forEach((item) => {
        revealObserver.observe(item);
      });
    }
  }

  initEducationTrack();

  if (sections.length === 0 || navLinks.length === 0) {
    return;
  }

  if (typeof IntersectionObserver !== "function") {
    return;
  }

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const currentId = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          const isActive = link.getAttribute("href") === `#${currentId}`;
          link.classList.toggle("is-active", isActive);
        });
      });
    },
    {
      threshold: 0.35,
      rootMargin: "-20% 0px -55% 0px",
    },
  );

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });
}

function initEducationTrack() {
  const educationTrack = document.querySelector(".education-card-track");

  if (!educationTrack) {
    return;
  }

  const educationCards = [...educationTrack.querySelectorAll(".education-card")];

  if (educationCards.length === 0) {
    return;
  }

  const cardsPerRow = 3;
  const connectorClasses = [
    "education-card--entry-left",
    "education-card--entry-right",
    "education-card--entry-top",
    "education-card--exit-right",
    "education-card--exit-left",
    "education-card--exit-down",
  ];
  const stateClasses = ["education-card--terminal"];
  const sequence = educationCards.map((_, index) => index);

  educationCards.forEach((card) => {
    card.classList.remove(...connectorClasses, ...stateClasses);
  });

  const terminalCard = educationCards.at(-1);
  terminalCard?.classList.add("education-card--terminal");

  sequence.forEach((cardIndex, sequenceIndex) => {
    const card = educationCards[cardIndex];
    const position = getEducationPosition(cardIndex, cardsPerRow);
    const previousIndex = sequence[sequenceIndex - 1];
    const nextIndex = sequence[sequenceIndex + 1];

    card.style.setProperty("--education-grid-column", String(position.column));
    card.style.setProperty("--education-grid-row", String(position.row));

    if (previousIndex !== undefined) {
      const entryDirection = getEducationEntryDirection(
        previousIndex,
        cardIndex,
        cardsPerRow,
      );
      card.classList.add(`education-card--entry-${entryDirection}`);
    }

    if (nextIndex !== undefined) {
      const exitDirection = getEducationExitDirection(
        cardIndex,
        nextIndex,
        cardsPerRow,
      );
      card.classList.add(`education-card--exit-${exitDirection}`);
    }
  });
}

function getEducationPosition(cardIndex, cardsPerRow) {
  const rowIndex = Math.floor(cardIndex / cardsPerRow);
  const columnIndex = cardIndex % cardsPerRow;
  const visualColumn = rowIndex % 2 === 0 ? columnIndex + 1 : cardsPerRow - columnIndex;

  return {
    row: rowIndex + 1,
    column: visualColumn,
  };
}

function getEducationEntryDirection(previousIndex, currentIndex, cardsPerRow) {
  const previousPosition = getEducationPosition(previousIndex, cardsPerRow);
  const currentPosition = getEducationPosition(currentIndex, cardsPerRow);

  if (currentPosition.row > previousPosition.row) {
    return "top";
  }

  return currentPosition.column > previousPosition.column ? "left" : "right";
}

function getEducationExitDirection(currentIndex, nextIndex, cardsPerRow) {
  const currentPosition = getEducationPosition(currentIndex, cardsPerRow);
  const nextPosition = getEducationPosition(nextIndex, cardsPerRow);

  if (nextPosition.row > currentPosition.row) {
    return "down";
  }

  return nextPosition.column > currentPosition.column ? "right" : "left";
}
