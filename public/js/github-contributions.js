import { initContributionCalendar } from "./contributions.js";

const control = document.querySelector("[data-github-contributions-control]");

if (control) {
  const loadButton = control.querySelector("[data-github-contributions-load]");
  const status = control.querySelector("[data-github-contributions-status]");
  const toast = control.querySelector("[data-github-contributions-toast]");
  const dismissButton = control.querySelector("[data-github-contributions-dismiss]");
  let toastTimer;

  const dismissToast = () => {
    window.clearTimeout(toastTimer);
    toast.hidden = true;
  };

  dismissButton?.addEventListener("click", dismissToast);

  loadButton?.addEventListener("click", async () => {
    loadButton.disabled = true;
    loadButton.textContent = "Loading…";
    status.textContent = "Fetching GitHub activity…";
    control.classList.add("is-loading");
    dismissToast();

    try {
      const response = await fetch("/api/github/contributions", {
        headers: { Accept: "application/json" },
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.code ?? "GITHUB_REQUEST_FAILED");
      }

      initContributionCalendar(result.data.years);
      status.textContent = result.stale
        ? "GitHub is temporarily unavailable. Showing the last retrieved activity."
        : "Live GitHub activity is displayed.";
      toast.hidden = false;
      toastTimer = window.setTimeout(dismissToast, 3000);
    } catch (error) {
      status.textContent =
        error instanceof TypeError
          ? "Could not reach GitHub. Showing the last saved snapshot."
          : "Live data is currently unavailable.";
    } finally {
      loadButton.disabled = false;
      loadButton.textContent = "Load Live GitHub Activity";
      control.classList.remove("is-loading");
    }
  });
}
