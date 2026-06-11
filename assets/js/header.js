import { $, $$, throttle } from "./utils.js";

export const initHeader = () => {
  const header = $(".header");
  if (!header) return;
  let lastY = window.scrollY;

  const onScroll = throttle(() => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 40);
    if (y > 200 && y > lastY) header.classList.add("is-hidden");
    else header.classList.remove("is-hidden");
    lastY = y;
  });
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  const toggle = $(".menu-toggle");
  const menu = $(".mobile-nav");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      menu.classList.toggle("is-open", !open);
      document.body.style.overflow = !open ? "hidden" : "";
    });
    $$(".mobile-nav a").forEach((a) =>
      a.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        menu.classList.remove("is-open");
        document.body.style.overflow = "";
      })
    );
  }
};
