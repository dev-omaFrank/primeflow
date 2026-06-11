import { initHeader } from "./header.js";
import { initReveal, initCursor, initMagnetic, initCounters, initScrollTop } from "./animations.js";
import { initAccordion, initTabs } from "./components.js";
import { initForm } from "./form.js";

const boot = () => {
  initHeader();
  initReveal();
  initCursor();
  initMagnetic();
  initCounters();
  initScrollTop();
  initAccordion();
  initTabs();
  initForm();
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
