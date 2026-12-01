# Proposal

## Why

The existing portfolio at konrad-schewe.de is outdated, relies on a PHP contact form (incompatible with static hosting), uses a heavy Bootstrap template with many unused dependencies, and no longer reflects the current professional profile. A redesign is needed to present an up-to-date, modern identity as a freelance full-stack developer, deployable as a static site on GitHub Pages.

## What Changes

- Replace the entire codebase with a new single-file, build-free implementation (`index.html` + `style.css` + `main.js`)
- Remove all PHP, jQuery, Bootstrap, and vendor dependency folders
- Replace Bootstrap progress bars with a modern skills presentation (tag/pill layout or animated bars using CSS only)
- Replace the PHP contact form with a `mailto:` link and direct contact info block
- Add scroll-triggered animations via AOS.js (CDN, no build step) and CSS custom properties
- Add a minimal sticky top navigation bar replacing the left sidebar layout
- Update all content to reflect current professional status (freelancer, SAP experience, actual projects)
- Add a German Impressum in the footer (§5 TMG compliance)
- Support two visual themes (dark and light) selectable at build time via CSS custom properties — initial delivery in dark mode

## Capabilities

### New Capabilities

- `site-foundation`: Static, build-free HTML/CSS/JS shell deployable on GitHub Pages — file structure, meta tags, font loading, AOS.js integration, responsive grid, sticky nav, footer with Impressum
- `portfolio-content`: All seven content sections with real copy — Hero, About, Skills, Experience/Resume, Portfolio, Contact, and Footer/Impressum
- `animations-and-ux`: Scroll-triggered fade/slide-in animations, parallax hero background, typewriter headline, hover micro-interactions, smooth scroll, and mobile-responsive layout

### Modified Capabilities

_(none — greenfield project)_

## Impact

- Entire `portfolio/` repository is replaced (new files only, no legacy code carried over)
- Contact form removed; no server-side dependency
- `portrait.png` (already in repo root) reused as profile photo
- GitHub Pages deployment: push `main` → live at konrad-schewe.de (custom domain via CNAME)
- No npm, no CI pipeline required
- AOS.js (~14 KB minified) loaded from jsDelivr CDN — only external runtime dependency
