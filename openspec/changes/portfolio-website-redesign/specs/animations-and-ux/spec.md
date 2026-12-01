# Spec Delta

## Purpose

Defines the motion design, interaction behavior, and responsive layout rules that give the portfolio site a modern, polished feel while keeping animations tasteful and performance-safe.

## ADDED Requirements

### Requirement: Scroll-triggered entrance animations
Every section's content SHALL animate into view (fade-in, slide-up, or equivalent) the first time it enters the viewport during downward scroll. Animations SHALL NOT replay on scroll-back.

#### Scenario: Section entrance on scroll
- **WHEN** the user scrolls down and a section enters the viewport for the first time
- **THEN** the section's content transitions from an initial hidden/offset state to its final visible position within 600 ms

#### Scenario: No replay on scroll-back
- **WHEN** the user scrolls back up past a section that already animated
- **THEN** the section remains in its final visible state; it does not reset and re-animate

### Requirement: Typewriter hero headline
The hero section SHALL display an animated typewriter sequence that cycles through at least two role strings (e.g., "Full-Stack Developer", "Freelancer") using vanilla JS or CSS — no external library beyond AOS.js.

#### Scenario: Typewriter loop
- **WHEN** the page finishes loading
- **THEN** the role text in the hero types out characters one by one, pauses, erases, and loops to the next string continuously

#### Scenario: Accessible fallback
- **WHEN** JavaScript is disabled or the animation cannot run
- **THEN** the first role string is visible as static text

### Requirement: Smooth scroll navigation
Clicking any anchor nav link SHALL scroll the page smoothly to the target section instead of jumping instantly.

#### Scenario: Nav link click
- **WHEN** the user clicks a navigation link (e.g., "About")
- **THEN** the page scrolls smoothly to the corresponding section over approximately 600–1000 ms

### Requirement: Hover micro-interactions on interactive elements
Navigation links, project cards, skill tags, and CTA buttons SHALL respond to pointer hover with a visible CSS transition (color shift, scale, underline, or border highlight) completing within 200–300 ms.

#### Scenario: Nav link hover
- **WHEN** the user hovers over a nav link
- **THEN** a visual change (color or underline) appears within one animation frame and completes within 300 ms

#### Scenario: Project card hover
- **WHEN** the user hovers over a portfolio project card
- **THEN** the card shows a lift or highlight effect (e.g., slight scale or box-shadow increase)

### Requirement: Mobile-responsive layout
The layout SHALL be fully usable on viewports from 320 px to 1440 px wide. Navigation SHALL collapse to a hamburger menu on viewports narrower than 768 px. No horizontal scrollbar SHALL appear at any breakpoint.

#### Scenario: Mobile nav
- **WHEN** the page is viewed at 375 px width
- **THEN** the full nav link list is hidden and a hamburger toggle is visible; tapping the toggle reveals the links

#### Scenario: No horizontal overflow
- **WHEN** the page is rendered at 320 px width
- **THEN** `document.documentElement.scrollWidth` equals `document.documentElement.clientWidth`

### Requirement: Reduced-motion accessibility
All CSS and JS animations SHALL respect the `prefers-reduced-motion: reduce` media query by either disabling or substantially reducing motion.

#### Scenario: Reduced motion enabled
- **WHEN** the user has enabled "Reduce Motion" in their OS accessibility settings
- **THEN** scroll-triggered transitions and typewriter animations are skipped or replaced with instant visibility changes; no continuous looping motion is present

### Requirement: Performance — no layout-blocking resources
CSS SHALL be loaded in `<head>` and JS SHALL be loaded with `defer` or placed before `</body>` so that the page renders its first contentful paint before scripts execute.

#### Scenario: Script loading
- **WHEN** the HTML source is inspected
- **THEN** every `<script>` tag either carries the `defer` attribute or appears immediately before `</body>`
