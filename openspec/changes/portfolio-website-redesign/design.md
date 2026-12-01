# Design

## Context

The portfolio repo currently contains only `portrait.png` and the OpenSpec config — no website files. The old site (separate `resume` repo) used Bootstrap, jQuery, GSAP, Swiper, Isotope, Glightbox, and a PHP contact form; it was a multi-file vendor-heavy template, not GitHub Pages compatible without a backend. See `proposal.md` for motivation.

The target is a fully static single-page site with zero build tooling: edit HTML/CSS/JS → push → deployed.

## Goals / Non-Goals

**Goals:**
- Single `index.html` + `style.css` + `main.js` file structure loadable with no build step
- Dark-mode-first design using CSS custom properties so an alternate light theme can be enabled by swapping one class or variable block
- AOS.js (scroll animations) loaded from jsDelivr CDN — the only external JS dependency
- Vanilla JS typewriter effect (~30 lines, no library)
- Mobile-first responsive layout using CSS Grid and Flexbox, hamburger nav at < 768 px
- `prefers-reduced-motion` respected throughout

**Non-Goals:**
- Light theme toggle at runtime (theme is baked in; a future change can wire a toggle)
- Contact form with backend / email sending — `mailto:` only
- Server-side rendering, SSG, or any build pipeline
- CMS or admin interface
- Analytics or cookie consent banner (can be added later)

## Decisions

### D1 — Single HTML file vs. multiple partials

**Decision:** One `index.html` with inline section markup.

**Why:** No build step means no templating engine. A single HTML file is simpler to deploy, easier to edit, and has zero dependency on a local server for development. For a one-page portfolio the file size stays well under 50 KB uncompressed.

**Alternatives:** Separate section HTML files assembled by a build script (e.g., 11ty, Vite) — rejected because it introduces a build dependency that conflicts with the "push to deploy" goal.

---

### D2 — CSS architecture: custom properties + BEM-lite

**Decision:** One `style.css` with CSS custom properties for the design token layer (colors, spacing, typography) and a flat, section-namespaced class convention (`hero__title`, `skills__tag`). No CSS preprocessor.

**Why:** Custom properties allow the full color theme to be switched by changing values in `:root` without a build step. BEM-lite keeps selectors readable and avoids specificity wars without requiring a methodology enforcer.

**Alternatives:**
- Tailwind CSS — rejects build requirement; PurgeCSS needed for small output.
- Bootstrap — heavy for a single-page portfolio; unused grid/component CSS bloats payload.
- CSS Modules — requires a bundler.

---

### D3 — Animation library: AOS.js only

**Decision:** Use AOS.js (~14 KB min+gzip from jsDelivr) for scroll-triggered entrance animations. Use vanilla JS for the typewriter. No GSAP, no ScrollMagic.

**Why:** AOS.js adds `data-aos` attributes to HTML elements and handles IntersectionObserver wiring automatically, reducing custom JS to near zero. GSAP's free tier covers what's needed but is 3–4× larger and requires more setup code.

**Alternatives:**
- Pure IntersectionObserver + CSS classes (no library) — viable but requires ~60 lines of JS boilerplate; AOS provides this plus easing presets.
- GSAP free tier — more powerful but overkill; ScrollTrigger alone is 25 KB min.

---

### D4 — Font loading: Google Fonts via `<link>` with `display=swap`

**Decision:** Load Inter (or similar modern sans-serif) from Google Fonts with `font-display: swap`.

**Why:** System font stacks produce inconsistent rendering across platforms. Google Fonts is free, widely cached, and the `preconnect` + `display=swap` pattern eliminates render-blocking.

**Alternatives:**
- Self-hosted WOFF2 — avoids third-party request but requires font files in repo. Can be a follow-up if privacy is a concern (GDPR consideration for `.de` domain).

---

### D5 — Contact form replacement

**Decision:** Replace PHP form with a `mailto:` link and direct display of contact channels (email, LinkedIn, GitHub).

**Why:** GitHub Pages serves only static files. All PHP-based form approaches require a third-party service (Formspree, Netlify Forms) which adds a dependency and potentially GDPR scope. `mailto:` is zero-dependency.

**Alternatives:**
- Formspree free tier — free but adds an external service and GDPR surface.
- GitHub Issues as contact — not professional for a portfolio.

---

### D6 — Design variant strategy

**Decision:** Deliver a single dark-mode variant. The CSS custom properties layer (`--color-bg`, `--color-text`, `--color-accent`) is designed so a light theme can be added by overriding the `:root` block under a `[data-theme="light"]` selector in a future change.

**Why:** Shipping two full visual variants in one change risks scope creep. The token-first CSS architecture makes a future theme toggle a ~20-line addition.

**Alternatives:**
- Deliver both themes now with a toggle — increases scope and testing surface; deferred to a follow-up.

## Risks / Trade-offs

| Risk | Mitigation |
|---|---|
| `portrait.png` may have no alt text or be too large for web | Compress to WebP and add descriptive `alt` during implementation |
| AOS.js CDN outage | Graceful degradation: content visible without animation (no layout dependency on AOS classes) |
| `mailto:` opens wrong or no mail client on some devices | Supplement with visible copy of the email address so users can copy-paste |
| Long single HTML file becomes hard to maintain | Comment each section clearly; this is acceptable for a portfolio — complexity stays bounded |
| Google Fonts request triggers GDPR concerns for `.de` domain | Font loading is a known low-risk accepted for now; self-hosting is the documented follow-up path (D4) |

## Migration Plan

1. Add `index.html`, `style.css`, `main.js`, `CNAME` to the `portfolio/` repo root
2. Push to `main` branch
3. In GitHub repo settings → Pages: set source to `main`, root (`/`)
4. Verify custom domain `konrad-schewe.de` resolves (DNS CNAME already points to `paul-finch.github.io` or equivalent)
5. Rollback: revert the commit; the previous state (empty repo) means the old `resume` repo site can remain live at the domain in the interim

## Open Questions

- Should the portfolio section include screenshots/thumbnails for each project, or text-only cards? (Thumbnails look better but require image assets not yet in the repo — deferred; tasks will note it as optional.)
