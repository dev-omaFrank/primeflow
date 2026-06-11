import { $, $$ } from "./utils.js";

// Accordion
export const initAccordion = () => {
  $$(".accordion__item").forEach((item) => {
    const trigger = item.querySelector(".accordion__trigger");
    const panel = item.querySelector(".accordion__panel");
    if (!trigger || !panel) return;
    trigger.addEventListener("click", () => {
      const open = item.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", String(open));
      panel.style.height = open ? panel.scrollHeight + "px" : "0";
    });
  });
};

// Tabs / product filter
export const initTabs = () => {
  const tabs = $$(".tab");
  const items = $$("[data-cat]");
  if (!tabs.length) return;
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      const filter = tab.dataset.filter;
      items.forEach((it) => {
        const match = filter === "all" || it.dataset.cat === filter;
        it.style.display = match ? "" : "none";
      });
    });
  });
};
