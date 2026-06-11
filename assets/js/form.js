import { $, $$ } from "./utils.js";

const showToast = (msg, isError = false) => {
  const t = document.createElement("div");
  t.className = "toast" + (isError ? " is-error" : "");
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add("is-visible"));
  setTimeout(() => {
    t.classList.remove("is-visible");
    setTimeout(() => t.remove(), 500);
  }, 4000);
};

const setError = (field, msg) => {
  const wrap = field.closest(".field");
  if (!wrap) return;
  wrap.classList.add("is-error");
  const err = wrap.querySelector(".field__error");
  if (err) err.textContent = msg;
};
const clearError = (field) => field.closest(".field")?.classList.remove("is-error");

export const initForm = () => {
  const form = $("#contact-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    const fields = ["name", "email", "message"];
    fields.forEach((n) => {
      const f = form.elements[n];
      if (!f.value.trim()) { setError(f, "Required"); ok = false; }
      else clearError(f);
    });
    const email = form.elements["email"];
    if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      setError(email, "Please enter a valid email");
      ok = false;
    }
    if (!ok) return;
    const payload = Object.fromEntries(new FormData(form).entries());
    console.log("Form submitted:", payload);
    form.reset();
    showToast("Thanks — we'll be in touch within 24 hours.");
  });

  $$("#contact-form input, #contact-form textarea, #contact-form select").forEach((f) => {
    f.addEventListener("input", () => clearError(f));
  });
};
