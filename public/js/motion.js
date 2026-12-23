import { initParticles } from "./particles.js";
import { initTactical } from "./tactical.js";

const CARD_SELECTOR = [
  ".skill-group",
  ".experience-card",
  ".project-card",
  ".timeline-card",
  ".contact-card",
  ".summary-panel",
].join(", ");

export function initMotion() {
  if (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  initScrollUi();
  initHeroScene();
  initCardMotion();
  initButtonGlow();
  initParticles();
  initTactical();
}

function initScrollUi() {
  const progress = document.createElement("div");
  progress.classList.add("scroll-progress");
  progress.setAttribute("aria-hidden", "true");
  document.body.append(progress);

  const header = document.querySelector(".site-header");
  let frame = 0;

  const update = () => {
    frame = 0;

    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;

    document.documentElement.style.setProperty("--scroll-progress", ratio.toFixed(4));

    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }
  };

  const requestUpdate = () => {
    if (!frame) {
      frame = window.requestAnimationFrame(update);
    }
  };

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });

  update();
}

function initHeroScene() {
  const scene = document.querySelector("[data-hero-scene]");

  if (!scene) {
    return;
  }

  let frame = 0;
  let visible = true;
  let queuedPointer = null;

  const writeProgress = () => {
    frame = 0;

    if (!visible) {
      return;
    }

    const rect = scene.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, -rect.top / Math.max(rect.height, 1)));

    scene.style.setProperty("--scene-progress", progress.toFixed(3));
  };

  const requestProgress = () => {
    if (!frame) {
      frame = window.requestAnimationFrame(writeProgress);
    }
  };

  window.addEventListener("scroll", requestProgress, { passive: true });
  window.addEventListener("resize", requestProgress, { passive: true });

  if (typeof IntersectionObserver === "function") {
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);

        if (visible) {
          requestProgress();
        }
      },
      { threshold: 0 },
    );

    observer.observe(scene);
  }

  writeProgress();

  const finePointer =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(pointer: fine)").matches;

  if (!finePointer) {
    return;
  }

  let pointerX = 0;
  let pointerY = 0;

  const queuePointer = () => {
    if (!queuedPointer) {
      queuedPointer = window.requestAnimationFrame(writePointer);
    }
  };

  const writePointer = () => {
    queuedPointer = null;
    scene.style.setProperty("--scene-pointer-x", pointerX.toFixed(3));
    scene.style.setProperty("--scene-pointer-y", pointerY.toFixed(3));
  };

  const resetPointer = () => {
    pointerX = 0;
    pointerY = 0;
    queuePointer();
  };

  // Track the pointer against the whole viewport so the portrait keeps its 3D
  // parallax while the cursor moves anywhere on the page, not only in the hero.
  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType && event.pointerType !== "mouse") {
        return;
      }

      const width = Math.max(window.innerWidth, 1);
      const height = Math.max(window.innerHeight, 1);

      pointerX = Math.min(1, Math.max(-1, (event.clientX / width - 0.5) * 2));
      pointerY = Math.min(1, Math.max(-1, (event.clientY / height - 0.5) * 2));

      if (!queuedPointer) {
        queuedPointer = window.requestAnimationFrame(writePointer);
      }
    },
    { passive: true },
  );

  window.addEventListener("blur", resetPointer);
  document.documentElement.addEventListener("pointerleave", resetPointer);
}

function initCardMotion() {
  const cards = document.querySelectorAll(CARD_SELECTOR);

  cards.forEach((card) => {
    let frame = 0;
    let nextTilt = null;

    const writeTilt = () => {
      frame = 0;

      if (!nextTilt) {
        return;
      }

      card.style.setProperty("--pointer-tilt-x", `${nextTilt.x.toFixed(2)}deg`);
      card.style.setProperty("--pointer-tilt-y", `${nextTilt.y.toFixed(2)}deg`);
      card.style.setProperty("--spot-x", `${nextTilt.spotX.toFixed(1)}%`);
      card.style.setProperty("--spot-y", `${nextTilt.spotY.toFixed(1)}%`);
    };

    card.addEventListener("pointermove", (event) => {
      if (event.pointerType && event.pointerType !== "mouse") {
        return;
      }

      const rect = card.getBoundingClientRect();

      if (rect.width === 0 || rect.height === 0) {
        return;
      }

      const offsetX = (event.clientX - rect.left) / rect.width;
      const offsetY = (event.clientY - rect.top) / rect.height;

      card.style.setProperty("--reveal-delay", "0ms");
      card.classList.add("is-tilting");

      nextTilt = {
        x: (0.5 - offsetY) * 8,
        y: (offsetX - 0.5) * 8,
        spotX: offsetX * 100,
        spotY: offsetY * 100,
      };

      if (!frame) {
        frame = window.requestAnimationFrame(writeTilt);
      }
    });

    card.addEventListener("pointerleave", () => {
      nextTilt = null;

      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }

      card.classList.remove("is-tilting");
      card.style.removeProperty("--pointer-tilt-x");
      card.style.removeProperty("--pointer-tilt-y");
      card.style.removeProperty("--spot-x");
      card.style.removeProperty("--spot-y");
    });

    card.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a, button")) {
        return;
      }

      card.style.setProperty("--reveal-delay", "0ms");
      card.classList.toggle("is-active");
    });
  });
}

function initButtonGlow() {
  const buttons = document.querySelectorAll(".button");

  buttons.forEach((button) => {
    let frame = 0;
    let nextGlow = null;

    const writeGlow = () => {
      frame = 0;

      if (!nextGlow) {
        return;
      }

      button.style.setProperty("--glow-x", `${nextGlow.x.toFixed(1)}%`);
      button.style.setProperty("--glow-y", `${nextGlow.y.toFixed(1)}%`);
    };

    button.addEventListener("pointermove", (event) => {
      if (event.pointerType && event.pointerType !== "mouse") {
        return;
      }

      const rect = button.getBoundingClientRect();

      if (rect.width === 0 || rect.height === 0) {
        return;
      }

      nextGlow = {
        x: ((event.clientX - rect.left) / rect.width) * 100,
        y: ((event.clientY - rect.top) / rect.height) * 100,
      };

      if (!frame) {
        frame = window.requestAnimationFrame(writeGlow);
      }
    });

    button.addEventListener("pointerleave", () => {
      nextGlow = null;

      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }

      button.style.removeProperty("--glow-x");
      button.style.removeProperty("--glow-y");
    });
  });
}
