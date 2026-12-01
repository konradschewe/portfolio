# Spec Delta

## Purpose

Provides the static, build-free HTML/CSS/JS shell that hosts the portfolio site on GitHub Pages with no server-side runtime or build tooling required.

## ADDED Requirements

### Requirement: Static deployment without build step
The site SHALL consist only of `index.html`, `style.css`, and `main.js` (plus static assets) and SHALL be deployable to GitHub Pages by pushing to the default branch with no build pipeline.

#### Scenario: Direct browser open
- **WHEN** `index.html` is opened directly in a browser or served from GitHub Pages
- **THEN** the page renders correctly with all styles and scripts loaded

#### Scenario: No build artifacts
- **WHEN** the repository root is inspected
- **THEN** there is no `package.json`, `node_modules/`, build output directory, or any file requiring a compiler or bundler to produce

### Requirement: Minimal external dependencies
The site SHALL load at most one external JavaScript library (AOS.js ≤ 20 KB minified) from a public CDN and one external font family (Google Fonts or equivalent). No jQuery, Bootstrap, PHP, or server-side scripting SHALL be required.

#### Scenario: Offline-capable core
- **WHEN** CDN resources fail to load
- **THEN** the page SHALL still render all content in a readable state without layout breakage (graceful degradation; animations may be absent)

#### Scenario: Dependency count
- **WHEN** the HTML is inspected for external script tags
- **THEN** at most two external resources are referenced (one font, one animation library)

### Requirement: GitHub Pages compatibility
The site SHALL include a `CNAME` file containing `konrad-schewe.de` and no server-redirect or `.htaccess` logic so that GitHub Pages can serve it at the custom domain.

#### Scenario: Custom domain routing
- **WHEN** GitHub Pages is configured for the repository with the custom domain
- **THEN** `https://konrad-schewe.de` resolves to `index.html` without 404 or redirect errors

### Requirement: Responsive meta and Open Graph tags
The `<head>` SHALL include a `viewport` meta tag, a descriptive `<title>`, `meta description`, and Open Graph `og:title`, `og:description`, and `og:image` tags.

#### Scenario: Mobile viewport
- **WHEN** the page is opened on a 375 px wide viewport
- **THEN** content fits within the viewport without horizontal scroll

#### Scenario: Social share preview
- **WHEN** the page URL is shared on a social platform that reads OG tags
- **THEN** the platform displays Konrad Schewe's name, a one-line description, and the portrait image in the preview card

### Requirement: Sticky navigation
The page SHALL include a navigation bar that remains fixed at the top of the viewport during scroll and highlights the section currently in view.

#### Scenario: Nav stays visible
- **WHEN** the user scrolls past the hero section
- **THEN** the navigation bar remains visible at the top of the page

#### Scenario: Active section highlight
- **WHEN** a section scrolls into the center of the viewport
- **THEN** the corresponding nav link is styled as active

### Requirement: German Impressum in footer
The page footer SHALL include an Impressum section compliant with §5 TMG containing: full name (Konrad Schewe), city (Karlsruhe), and email address.

#### Scenario: Impressum content
- **WHEN** the user scrolls to or navigates to the footer
- **THEN** an "Impressum" heading and the required §5 TMG fields are visible in plain text
