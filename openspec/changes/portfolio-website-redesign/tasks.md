# Tasks

## 1. Project Foundation

- [x] 1.1 Create `index.html` with valid HTML5 boilerplate: `<!DOCTYPE html>`, `<html lang="en">`, `<head>` with charset, viewport meta, and placeholder title/description — verify the file opens in a browser and passes W3C HTML5 structure check
- [x] 1.2 Create `style.css` with `:root` CSS custom property block defining all design tokens (colors, spacing, font sizes, border radius, transition duration) for the dark theme — verify no syntax errors via browser DevTools console
- [x] 1.3 Create `main.js` as an empty module scaffold (strict mode, `DOMContentLoaded` guard) linked from `index.html` with `defer` — verify no console errors on page load
- [x] 1.4 Add AOS.js and AOS CSS from jsDelivr CDN (CSS in `<head>`, JS before `</body>` with `defer`), call `AOS.init()` in `main.js` — verify AOS loads without console errors by checking `window.AOS` is defined in DevTools
- [x] 1.5 Add Google Fonts `<link>` with `preconnect` and `font-display=swap` for Inter (or chosen typeface) in `<head>` — verify the font renders on a text element in the browser
- [x] 1.6 Create `CNAME` file at repo root containing `konrad-schewe.de` — verify file contains exactly that string with no trailing whitespace or extra lines

## 2. Sticky Navigation

- [x] 2.1 Implement the `<nav>` element with links to all 7 sections (`#hero`, `#about`, `#skills`, `#experience`, `#portfolio`, `#contact`, `#impressum`) and a site name/logo — verify all anchor links scroll to their section
- [x] 2.2 Style the nav to be fixed at the top of the viewport (`position: fixed; top: 0`) with a background color and z-index above page content — verify nav stays visible when scrolled 500 px down
- [x] 2.3 Implement hamburger toggle button (visible only at < 768 px) that shows/hides the nav links using a CSS class toggled via JS — verify on a 375 px viewport that the full nav is hidden on load and visible after clicking the toggle
- [x] 2.4 Implement active-section highlight: use `IntersectionObserver` in `main.js` to add an `active` class to the nav link matching the section currently in view — verify that scrolling through sections updates the highlighted nav link

## 3. Hero Section

- [x] 3.1 Implement full-viewport `<section id="hero">` with `min-height: 100vh` and centered content (name heading, animated role line, tagline, CTA button) — verify section fills the viewport on 1440 px and 375 px widths
- [x] 3.2 Implement the typewriter effect in `main.js`: cycle through at least two role strings ("Full-Stack Developer", "Freelancer") with character-by-character typing, pause, and backspace loop — verify the animation runs on page load and loops continuously
- [x] 3.3 Add `prefers-reduced-motion` guard in `main.js`: when the media query matches, skip the typewriter loop and display the first role string as static text — verify by toggling Reduce Motion in macOS System Settings and reloading
- [x] 3.4 Wire the CTA button to smooth-scroll to `#contact` — verify click scrolls smoothly past other sections to Contact

## 4. About Section

- [x] 4.1 Implement `<section id="about">` with a two-column layout (photo + bio) that stacks to single-column on mobile — verify layout on 375 px width
- [x] 4.2 Add `<img src="portrait.png" alt="Konrad Schewe — Full-Stack Developer">` and style it as a rounded or square portrait (min 200 × 200 px display) — verify image loads and `alt` text is present in the DOM
- [x] 4.3 Write bio copy: freelance full-stack developer, Karlsruhe, available for projects, B.Sc. DHBW Karlsruhe; include language disclosure (German native, English advanced) — verify no street address or phone number appears in the HTML
- [x] 4.4 Annotate all About section elements with `data-aos="fade-up"` attributes for entrance animation — verify they animate in when scrolling into view

## 5. Skills Section

- [x] 5.1 Implement `<section id="skills">` with two labeled groups: "Languages & Tools" (TypeScript, JavaScript, HTML, CSS, Java, Python) and "Frameworks & Platforms" (Angular, NestJS, Node.js, Android, SAPUI5) — verify both groups and all listed skills are present in the HTML
- [x] 5.2 Style each skill as a pill/tag component using CSS custom properties (background, border, text color from `:root` tokens) with a hover color-shift transition — verify no numeric percentage text appears as rendered content
- [x] 5.3 Add `data-aos="fade-up"` with staggered `data-aos-delay` on skill groups — verify staggered entrance on first scroll into view

## 6. Experience / Resume Section

- [x] 6.1 Implement `<section id="experience">` with a vertical CSS timeline layout (line + dot + content card pattern) — verify timeline renders correctly on 1440 px and 375 px
- [x] 6.2 Add "Freelance Full-Stack Developer" entry (current) as the first/top item — verify it appears before SAP entry and reads as current/ongoing
- [x] 6.3 Add "Vocational Training Student — SAP SE, Walldorf (2019–2022)" entry with bullet points covering at least two project highlights (AI/ML legal clause classification, Intelligent RPA KPI system) — verify both highlights are present
- [x] 6.4 Add Education subsection with B.Sc. Computer Science, DHBW Karlsruhe (GPA 1.4) — verify degree title and institution are present
- [x] 6.5 Add Voluntary Year entry: Ev. Stiftung Lichtenstern, Löwenstein (2018–2019) — verify present in the HTML
- [x] 6.6 Apply `data-aos="fade-left"` alternating with `data-aos="fade-right"` on timeline items — verify entrance animations trigger on scroll

## 7. Portfolio Section

- [x] 7.1 Implement `<section id="portfolio">` with a responsive card grid (2–3 columns on desktop, 1 on mobile) — verify no horizontal overflow on 375 px
- [x] 7.2 Add Spoticheck card: title "Spoticheck", description "Cross-platform app to analyze and visualize your Spotify listening habits", technology tags (TypeScript, Angular, Cordova), and a link to `https://spoticheck.com` opening in a new tab with `rel="noopener noreferrer"` — verify link target and rel attribute in HTML
- [x] 7.3 Add Dice Detection card: title "Dice Detection", description "Research project comparing Computer Vision methods (YOLO, Faster R-CNN) for dice bounding-box prediction", technology tag (Python, Computer Vision) — verify card is present with no external link (research only)
- [x] 7.4 (Optional) Add a placeholder thumbnail image to each card if image assets are available; otherwise use a styled CSS gradient placeholder — verify cards render without broken image icons
- [x] 7.5 Apply hover lift effect (CSS `transform: translateY(-4px)` + `box-shadow` increase) on card hover — verify transition completes within 300 ms visually

## 8. Contact Section

- [x] 8.1 Implement `<section id="contact">` with a `mailto:konrad.schewe@outlook.de` link styled as a prominent button — verify clicking the link opens the system mail client on macOS
- [x] 8.2 Display the email address as visible copy below or beside the button — verify the email is readable in the DOM without needing to interact
- [x] 8.3 Add LinkedIn icon-link (`https://www.linkedin.com/in/konrad-schewe-6873791b6/`) and GitHub icon-link (`https://github.com/Paul-Finch`), both with `target="_blank" rel="noopener noreferrer"` — verify both links open the correct profiles in a new tab
- [x] 8.4 Verify no `<form>` element with a PHP action is present in the contact section — grep `index.html` for `.php` and confirm zero matches

## 9. Footer and Impressum

- [x] 9.1 Implement `<footer>` with copyright line, Impressum heading, and §5 TMG content (Konrad Schewe, Karlsruhe, `konrad.schewe@outlook.de`) — verify all three fields are present as plain text
- [x] 9.2 Verify Impressum is reachable via a `#impressum` anchor and the nav (or a footer link) — verify clicking any "Impressum" link scrolls to the section

## 10. Meta, Open Graph, and Accessibility

- [x] 10.1 Add `<title>Konrad Schewe — Full-Stack Developer & Freelancer</title>` and `<meta name="description">` with a one-sentence summary — verify in browser tab and DevTools
- [x] 10.2 Add Open Graph tags: `og:title`, `og:description`, `og:image` (pointing to `portrait.png`), `og:url` — verify by pasting the URL into the LinkedIn post composer preview (or use a local OG tag checker)
- [x] 10.3 Add `lang="en"` on `<html>` and `aria-label` attributes on icon-only links — verify via browser accessibility inspector that no unnamed interactive elements are flagged
- [x] 10.4 Verify `prefers-reduced-motion` coverage: open DevTools → Rendering → Emulate CSS media `prefers-reduced-motion: reduce` and confirm no looping or large-scale animations are active

## 11. Responsive and Performance Verification

- [ ] 11.1 Test layout at 320 px, 375 px, 768 px, 1024 px, and 1440 px viewport widths in browser DevTools — confirm no horizontal scrollbar at any breakpoint
- [ ] 11.2 Run Lighthouse in Chrome DevTools (Mobile preset) on the local `index.html` and verify: Performance ≥ 85, Accessibility ≥ 90, Best Practices ≥ 90, SEO ≥ 90
- [x] 11.3 Inspect `index.html` and confirm every `<script>` tag either carries `defer` or appears immediately before `</body>` — zero blocking script tags in `<head>`

## 12. GitHub Pages Deployment

- [ ] 12.1 Push `index.html`, `style.css`, `main.js`, `portrait.png`, and `CNAME` to the `main` branch — verify all five files appear in the GitHub repository
- [ ] 12.2 Enable GitHub Pages for the repo (Settings → Pages → Source: Deploy from branch `main`, folder `/`) — verify GitHub Actions shows a successful pages deployment
- [ ] 12.3 Visit `https://konrad-schewe.de` and verify the site loads, all sections are reachable via nav, and no console errors appear

## Workflow follow-up

- Archive the change after all tasks are complete and the site is live at `konrad-schewe.de`.
