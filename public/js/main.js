import { initMotion } from "./motion.js";
import { initNavigation } from "./navigation.js";
import { initResumeViewer } from "./resume-viewer.js";
import { initSections } from "./sections.js";
import { initTheme } from "./theme.js";

document.documentElement.classList.add("js");

if (window.portfolioRevealFallback) {
  window.clearTimeout(window.portfolioRevealFallback);
}

initNavigation();
initSections();
initMotion();
initTheme();
initResumeViewer();
