# Prime Flow Engineering & Lubricants Services — Corporate Website

A blazing-fast, SEO-optimized, fully responsive 5-page corporate website built with **pure HTML5, modern CSS, and vanilla ES6+ JavaScript** — zero frameworks, zero build steps, zero dependencies.

> **Powering Performance. Engineering Excellence.**

---

## ✨ Highlights

- **5 fully responsive pages** — Home, About, Services, Products, Contact
- **Zero dependencies** — no jQuery, GSAP, Swiper, AOS, or framework runtime
- **Vanilla animations** — Web Animations API, `IntersectionObserver`, `requestAnimationFrame`
- **Modular CSS** (CUBE-inspired): `base / layout / components / animations / utility`
- **ES6 modules** with per-feature files (`header.js`, `animations.js`, `form.js`, `components.js`)
- **SEO ready** — per-page titles, meta descriptions, Open Graph, Twitter cards, JSON-LD LocalBusiness schema, sitemap, robots.txt
- **Accessible** — skip link, focus-visible outlines, ARIA on interactive widgets, `prefers-reduced-motion` support
- **Custom cursor**, magnetic buttons, sticky glassmorphism header, stat counters, accordion services, product filtering, validated contact form

---

## 📁 Project Structure

```
primeflow-site/
├── index.html            # Home
├── about.html
├── services.html
├── products.html
├── contact.html
├── robots.txt
├── sitemap.xml
├── README.md
└── assets/
    ├── css/
    │   ├── base.css         # Reset + design tokens + typography
    │   ├── layout.css       # Container, grid, section helpers
    │   ├── components.css   # Buttons, header, hero, cards, accordion, form...
    │   ├── animations.css   # Reveal & keyframes
    │   └── utility.css      # Helper classes
    ├── js/
    │   ├── utils.js         # $, $$, throttle, debounce, lerp, observe()
    │   ├── animations.js    # Reveal, custom cursor, magnetic, counters, scroll-top
    │   ├── header.js        # Sticky header, mobile menu
    │   ├── components.js    # Accordion + tab/product filtering
    │   ├── form.js          # Contact form validation + toast
    │   └── main.js          # Entry point (loaded as type="module")
    └── images/
        ├── hero.jpg
        ├── about-1.jpg, about-2.jpg
        ├── service-*.jpg
        ├── product-*.jpg
        └── logo.png
```

---

## 🚀 Getting Started

You don't need Node, npm, Vite, or any build pipeline. Just serve the folder over HTTP.

### Option 1 — Python (built-in)

```bash
cd primeflow-site
python3 -m http.server 8080
```

Open <http://localhost:8080>.

### Option 2 — Node (one-liner)

```bash
cd primeflow-site
npx serve .          # or: npx http-server -p 8080
```

### Option 3 — VS Code

Install the **Live Server** extension, right-click `index.html`, **Open with Live Server**.

> ⚠️ JS modules (`type="module"`) require an HTTP origin — opening `index.html` via `file://` will throw CORS errors. Always serve through one of the methods above.

---

## 🌍 Deployment

Drop the folder onto any static host:

| Host          | How |
|---------------|-----|
| **Netlify**   | Drag the `primeflow-site` folder onto <https://app.netlify.com/drop> |
| **Vercel**    | `vercel deploy` in the project root |
| **GitHub Pages** | Push to a repo, enable Pages on the `main` branch root |
| **Cloudflare Pages** | Connect repo → build command empty → output dir `/` |
| **Any FTP**   | Upload the folder to `public_html/` |

No environment variables. No build step. No server-side code.

---

## 🎨 Design System

All design tokens live in `assets/css/base.css` under `:root`. Edit there to retheme globally.

| Token | Value |
|-------|-------|
| `--color-navy` | `#0a1931` |
| `--color-amber` | `#ffc947` |
| `--font-display` | Space Grotesk (Google Fonts) |
| `--font-body` | Inter (Google Fonts) |
| Type scale | Fluid via `clamp()` |

Animations respect `prefers-reduced-motion`.

---

## 🔍 SEO Checklist

- ✅ Unique `<title>` + `<meta name="description">` per page
- ✅ Canonical link on every page
- ✅ Open Graph + Twitter Card tags
- ✅ JSON-LD `LocalBusiness` schema on every page
- ✅ `sitemap.xml` and `robots.txt` at the root
- ✅ Semantic HTML5 landmarks (`header`, `nav`, `main`, `footer`, `article`, `section`)
- ✅ Single `<h1>` per page
- ✅ All images include `width`, `height`, and `alt`
- ✅ Below-the-fold images use `loading="lazy"`; hero is preloaded

Replace the relative URLs in canonical / og:url with your production domain once published.

---

## ♿ Accessibility

- Skip-to-content link
- Visible `:focus-visible` outlines in amber
- ARIA: `aria-expanded` on the menu toggle and accordion, `aria-current="page"` on active nav, `aria-label` on icon-only buttons
- WCAG AA contrast for body text and buttons
- Respects `prefers-reduced-motion: reduce`

---

## 📞 Brand Info

- **Company:** Prime Flow Engineering & Lubricants Services
- **Address:** 27 Yisa Street, Itire, Surulere, Lagos, Nigeria
- **Phone:** +234 070 6128 7615
- **Email:** primeflowengineeringlubricants@gmail.com
- **Hours:** Mon – Sat, 8AM – 6PM

---

## 🛠️ Customisation Cheatsheet

| Task | File |
|------|------|
| Change brand colors | `assets/css/base.css` → `:root` |
| Edit nav links | Top of every `*.html` (`.nav` block) |
| Add a service | `services.html` → `.accordion` |
| Add a product | `products.html` → `.product-grid` |
| Replace hero image | `assets/images/hero.jpg` (preloaded in `<head>`) |
| Wire the form to a backend | `assets/js/form.js` → replace the `console.log` with a `fetch` POST |

---

## 📜 License

© 2024 Prime Flow Engineering & Lubricants Services. All rights reserved.
