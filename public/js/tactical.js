const HOT_SELECTOR = "a, button, input, select, textarea, summary, [tabindex]";

export function initTactical() {
  if (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const finePointer =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(pointer: fine)").matches;

  const corners = document.createElement("div");
  corners.className = "hud-corners";
  corners.setAttribute("aria-hidden", "true");
  corners.innerHTML = "<i></i><i></i><i></i><i></i>";
  document.body.append(corners);

  const navSections = [
    ...document.querySelectorAll("main section[id]"),
  ].filter((section) => section.getAttribute("id") !== "home");

  if (finePointer && navSections.length > 0) {
    document.addEventListener("keydown", (event) => {
      const target = event.target;

      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        (target instanceof HTMLElement && target.isContentEditable)
      ) {
        return;
      }

      const index = Number(event.key) - 1;

      if (index >= 0 && index < navSections.length) {
        navSections[index].scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  if (!finePointer) {
    return;
  }

  const crosshair = document.createElement("div");
  crosshair.className = "hud-crosshair";
  crosshair.setAttribute("aria-hidden", "true");
  crosshair.innerHTML = '<span class="hud-ring"></span>';
  document.body.append(crosshair);

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;
  let frame = 0;
  let pageVisible = !document.hidden;

  const tick = () => {
    frame = 0;

    currentX += (targetX - currentX) * 0.22;
    currentY += (targetY - currentY) * 0.22;
    crosshair.style.transform =
      `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;

    if (pageVisible) {
      frame = window.requestAnimationFrame(tick);
    }
  };

  const requestTick = () => {
    if (!frame && pageVisible) {
      frame = window.requestAnimationFrame(tick);
    }
  };

  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType && event.pointerType !== "mouse") {
        return;
      }

      targetX = event.clientX;
      targetY = event.clientY;
      crosshair.classList.add("is-visible");
      requestTick();
    },
    { passive: true },
  );

  document.addEventListener(
    "pointerover",
    (event) => {
      if (
        event.target instanceof Element &&
        event.target.closest(HOT_SELECTOR)
      ) {
        crosshair.classList.add("is-hot");
      }
    },
    { passive: true },
  );
  document.addEventListener(
    "pointerout",
    (event) => {
      if (
        event.target instanceof Element &&
        event.target.closest(HOT_SELECTOR)
      ) {
        crosshair.classList.remove("is-hot");
      }
    },
    { passive: true },
  );
  document.documentElement.addEventListener("pointerleave", () => {
    crosshair.classList.remove("is-visible", "is-hot");
  });

  document.addEventListener("visibilitychange", () => {
    pageVisible = !document.hidden;

    if (pageVisible) {
      requestTick();
    } else if (frame) {
      window.cancelAnimationFrame(frame);
      frame = 0;
    }
  });

  requestTick();
}
