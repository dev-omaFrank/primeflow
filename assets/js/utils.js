// Utility helpers
export const $ = (sel, ctx = document) => ctx.querySelector(sel);
export const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

export const throttle = (fn, limit = 16) => {
  let waiting = false;
  return (...args) => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => { fn(...args); waiting = false; });
  };
};

export const debounce = (fn, wait = 200) => {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
};

export const lerp = (a, b, n) => (1 - n) * a + n * b;

export const observe = (els, cb, opts = { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }) => {
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => cb(el, true));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        cb(entry.target, true);
        io.unobserve(entry.target);
      }
    });
  }, opts);
  els.forEach((el) => io.observe(el));
};
