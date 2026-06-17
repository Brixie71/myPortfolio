import { initNavigation } from "./navigation.js";
import { initSections } from "./sections.js";
import { initTheme } from "./theme.js";

document.documentElement.classList.add("js");

if (window.portfolioRevealFallback) {
  window.clearTimeout(window.portfolioRevealFallback);
}

initNavigation();
initSections();
initTheme();
