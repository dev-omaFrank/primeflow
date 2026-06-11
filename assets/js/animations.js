import { $, $$, throttle, lerp, observe } from "./utils.js";

// Reveal-on-scroll
export const initReveal = () => {
  observe($$(".reveal"), (el) => el.classList.add("is-visible"));
};

// Custom cursor (desktop only)
export const initCursor = () => {
  if (matchMedia("(hover: none), (max-width: 900px)").matches) return;
  const dot = document.createElement("div");
  const ring = document.createElement("div");
  dot.className = "cursor-dot";
  ring.className = "cursor-ring";
  document.body.append(dot, ring);

  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener("mousemove", (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
  }, { passive: true });

  const animate = () => {
    rx = lerp(rx, mx, 0.18);
    ry = lerp(ry, my, 0.18);
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(animate);
  };
  animate();

  $$("a, button, .tab, [data-cursor]").forEach((el) => {
    el.addEventListener("mouseenter", () => ring.classList.add("is-hovering"));
    el.addEventListener("mouseleave", () => ring.classList.remove("is-hovering"));
  });
};

// Magnetic buttons
export const initMagnetic = () => {
  if (matchMedia("(hover: none)").matches) return;
  $$("[data-magnetic]").forEach((btn) => {
    let raf;
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25;
      const y = (e.clientY - r.top - r.height / 2) * 0.25;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
    });
    btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
  });
};

// Stat counters
export const initCounters = () => {
  const els = $$("[data-count]");
  observe(els, (el) => {
    const target = parseInt(el.dataset.count, 10);
    const dur = 1600;
    const start = performance.now();
    const step = (t) => {
      const p = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(target * eased).toLocaleString();
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString() + (el.dataset.suffix || "");
    };
    requestAnimationFrame(step);
  });
};

// Scroll-to-top
export const initScrollTop = () => {
  const btn = $(".float-btn--top");
  if (!btn) return;
  const onScroll = throttle(() => {
    btn.classList.toggle("is-visible", window.scrollY > 500);
  });
  window.addEventListener("scroll", onScroll, { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
};
