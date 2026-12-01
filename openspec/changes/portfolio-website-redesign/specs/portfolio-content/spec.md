# Spec Delta

## Purpose

Defines all seven content sections of the portfolio page with accurate, up-to-date information about Konrad Schewe — replacing all placeholder copy and outdated profile data from the previous site.

## ADDED Requirements

### Requirement: Hero section
The page SHALL open with a full-viewport hero section displaying the owner's name, an animated role headline (typewriter or reveal effect), a one-line tagline, and a call-to-action link to the Contact section.

#### Scenario: Headline content
- **WHEN** the page loads
- **THEN** "Konrad Schewe" is visible as the primary heading and an animated sequence of roles (e.g., "Full-Stack Developer", "Freelancer") plays automatically

#### Scenario: Call-to-action
- **WHEN** the user clicks the CTA button in the hero
- **THEN** the page smooth-scrolls to the Contact section

### Requirement: About section
The page SHALL include an About section with the portrait photo (`portrait.png`), a short bio describing Konrad as a freelance full-stack developer based in Karlsruhe, and key facts (location, availability for freelance, email).

#### Scenario: Photo display
- **WHEN** the About section is in view
- **THEN** `portrait.png` is displayed at no smaller than 200 × 200 px and is not distorted

#### Scenario: No personal address or phone number
- **WHEN** the About section is inspected
- **THEN** no street address and no phone number are present (email and city are permitted)

### Requirement: Skills section
The page SHALL list technical skills grouped into at least two categories (e.g., Languages and Frameworks) covering TypeScript/JavaScript, HTML/CSS, Node.js, Angular, NestJS, Java, Python, and Android. Each skill SHALL be rendered as a tag, pill, or labeled bar — no raw percentage numbers shown to the user.

#### Scenario: Skill grouping
- **WHEN** the Skills section is in view
- **THEN** skills are visually separated into at least two labeled groups

#### Scenario: No percentage numbers
- **WHEN** the HTML and visible text are inspected
- **THEN** no skill entry shows a numeric percentage (e.g., "90%") as visible copy

### Requirement: Experience / Resume section
The page SHALL present a vertical timeline of professional experience entries covering: freelance full-stack developer (current), and vocational training student at SAP SE with key project highlights (AI/ML, RPA, UI5). It SHALL also show education (B.Sc. DHBW Karlsruhe, GPA 1.4) and the voluntary year (2018–2019, Ev. Stiftung Lichtenstern).

#### Scenario: Chronological order
- **WHEN** the Experience section is in view
- **THEN** entries are ordered with the most recent at the top

#### Scenario: SAP highlights included
- **WHEN** the SAP entry is expanded or visible
- **THEN** at least two project types from the SAP rotation (AI/ML, RPA, or UI5) are listed as bullet points or sub-items

### Requirement: Portfolio section
The page SHALL show at least two portfolio project cards, each with a title, one-line description, and a link or tag indicating the technology category. Spoticheck (spoticheck.com, cross-platform Spotify stats) SHALL be present with a live link. Dice Detection (Computer Vision research) SHALL be present.

#### Scenario: Spoticheck external link
- **WHEN** the user clicks the Spoticheck card link
- **THEN** the browser navigates to `https://spoticheck.com` in a new tab

#### Scenario: Minimum card content
- **WHEN** any project card is inspected
- **THEN** it contains a project title, a description of one or more sentences, and at least one technology tag

### Requirement: Contact section
The page SHALL include a Contact section with a `mailto:` link to `konrad.schewe@outlook.de`, links to LinkedIn (`linkedin.com/in/konrad-schewe-6873791b6`) and GitHub (`github.com/Paul-Finch`), all opening in new tabs. No server-side form SHALL be present.

#### Scenario: Mailto link
- **WHEN** the user clicks the email contact link
- **THEN** the default mail client opens a new message pre-addressed to `konrad.schewe@outlook.de`

#### Scenario: No PHP form
- **WHEN** the HTML source is inspected
- **THEN** there is no `<form>` with `action` pointing to a `.php` endpoint and no reference to any server-side handler

### Requirement: Language and human-language disclosure
The page SHALL note Konrad's spoken languages (German native, English advanced) in the About or Contact section.

#### Scenario: Language display
- **WHEN** the About or Contact section is in view
- **THEN** German (native) and English (advanced) are listed

