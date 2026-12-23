export function initResumeViewer() {
  const rig = document.querySelector("[data-pdf-rig]");

  if (!rig) {
    return;
  }

  initFullscreenToggle(rig);
}

function initFullscreenToggle(rig) {
  const button = document.querySelector("[data-pdf-fullscreen]");

  if (
    !button ||
    !document.fullscreenEnabled ||
    typeof rig.requestFullscreen !== "function"
  ) {
    return;
  }

  button.hidden = false;
  button.setAttribute("aria-pressed", "false");

  button.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement === rig) {
        await document.exitFullscreen();
      } else {
        await rig.requestFullscreen();
      }
    } catch (error) {
      // Fullscreen can be blocked by the browser; keep the inline viewer usable.
    }
  });

  document.addEventListener("fullscreenchange", () => {
    const isFullscreen = document.fullscreenElement === rig;

    button.textContent = isFullscreen ? "Exit full screen" : "Expand view";
    button.setAttribute("aria-pressed", String(isFullscreen));
  });
}
