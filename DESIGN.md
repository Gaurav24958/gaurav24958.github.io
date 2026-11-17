---
name: gaurav.life
description: A life told in two chapters. India in warm terracotta, Ireland in deep green.
colors:
  india-bg: "#1A0F00"
  india-bg-alt: "#2A1A05"
  india-text: "#FDF6EC"
  india-text-muted: "#C49A6C"
  india-accent: "#E07B39"
  india-accent-2: "#C0392B"
  india-border: "#D4B896"
  india-curtain: "#F4A124"
  india-link: "#E8A557"
  ireland-bg: "#0D1F15"
  ireland-bg-alt: "#152B1E"
  ireland-text: "#F0F4F1"
  ireland-text-muted: "#7FB898"
  ireland-accent: "#2D6A4F"
  ireland-accent-2: "#1B4332"
  ireland-border: "#A8C5B0"
  ireland-curtain: "#1B4332"
  ireland-link: "#5FD381"
typography:
  display:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: "5rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: "3.5rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.2em"
rounded:
  sm: "4px"
  btn: "6px"
  card: "8px"
  photo: "16px"
  pill: "50px"
spacing:
  max-width: "960px"
  nav-height: "70px"
components:
  button-primary:
    backgroundColor: "{colors.india-accent}"
    textColor: "#FFFFFF"
    rounded: "{rounded.btn}"
    padding: "0.75rem 1.5rem"
  button-primary-hover:
    backgroundColor: "{colors.india-accent-2}"
  card:
    backgroundColor: "{colors.india-bg-alt}"
    rounded: "{rounded.card}"
    padding: "1.5rem"
  tag:
    textColor: "{colors.india-text-muted}"
    rounded: "20px"
    padding: "0.4rem 0.8rem"
  toggle-btn-active:
    backgroundColor: "{colors.india-accent}"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
---

# Design System: gaurav.life

## 1. Overview

**Creative North Star: "Two Chapters, One Story"**

The site is a personal portfolio told as a life in two chapters. India is warm: dark brown paper, cream text, terracotta and saffron. Ireland is cool: deep forest green, sage, emerald. Every color is a token on `[data-chapter="india"]` or `[data-chapter="ireland"]`, so the same components change mood with the chapter. The Life page is the centrepiece, a horizontal journey through five chapters (Childhood, School, College, Work, Ireland) with archival photo collages.

Layout is a single centred column capped at 960px with a sticky top nav. Headings mix a classical serif for names and chapter titles with a semibold sans for section headings. Mono is used for labels, dates, tags and stats. Content sits in softly rounded cards on a slightly lighter surface with a warm gradient.

The voice is editorial, calm and minimal. The system rejects SaaS landing pages, generic about-me pages, bounce animations, and tiny uppercase tracked eyebrows on every section. Motion is calm and purposeful and uses one entrance curve.

**Key Characteristics:**
- Two chapter palettes, all colors exposed as `--color-*` custom properties per chapter.
- Dark backgrounds in both chapters; warm brown for India, deep green for Ireland.
- EB Garamond for names and chapter titles, Inter for section headings and prose, IBM Plex Mono for labels.
- Cards with 8px corners, a 1px chapter border, and a soft shadow that deepens on hover.
- Photographs carry a sepia filter at rest and return to color on hover.
- Firsts (`em.life-firsts`) are the signature emphasis: italic serif in the accent color.
- Responsive rules live in `css/modules/responsive.css`; the main breakpoint is 768px. Below it the Life page becomes a vertical stack showing one chapter card at a time.
- Motion tokens: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` for entrances, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` for on-screen movement, `--duration-base: 300ms`, which collapses to 0.01ms under reduced motion.

## 2. Colors: The Two Chapters Palette

Each chapter is a dark ground, a lighter card surface, cream or mist text, a muted secondary, one accent and a deeper second accent.

### Primary
- **Terracotta** (india-accent): India's accent. Firsts, chapter labels, active chapter toggle, primary buttons, timeline dots.
- **Emerald** (ireland-accent): Ireland's accent, in the same roles.

### Secondary
- **Deep Red** (india-accent-2): hover state for India's buttons and links.
- **Forest** (ireland-accent-2): hover state for Ireland's buttons and the active toggle.
- **Link Amber / Link Mint** (india-link / ireland-link): inline link colors set per chapter.

### Tertiary
- **Saffron Curtain / Forest Curtain** (curtain): only on the full-screen travel curtain between chapters.

### Neutral
- **Dark Earth / Deep Pine** (bg): page background and nav.
- **Burnt Umber / Pine Shade** (bg-alt): cards, stats blocks, sidebars, code.
- **Cream / Mist** (text): all primary text.
- **Tan / Sage** (text-muted): dates, captions, reflections, tags.
- **Wheat / Pale Sage** (border): 1px card and tag borders.

### Named Rules
**The Chapter Token Rule.** New CSS uses `var(--color-*)` tokens only. Existing literal colors stay as they are, but no new literals are added.

**The Accent Marks Meaning Rule.** The accent marks a first, a label, an action or the current chapter. It never fills a large area.

## 3. Typography

**Display Font:** EB Garamond (with Georgia)
**Body Font:** Inter (with system-ui)
**Label/Mono Font:** IBM Plex Mono

**Character:** A book serif names people and chapters. A clean sans carries headings and reading text. A small mono states facts. Fonts come from Google Fonts with `display=swap`.

### Hierarchy
- **Display** (600, 5rem desktop, 2.5rem at 768px and below, line-height 1.1): hero names and the Life intro heading.
- **Headline** (600 serif, 3.5rem, line-height 1.1): Life chapter titles.
- **Title** (600 Inter, 1.5rem): section h2s.
- **Body** (400 Inter, 1rem, line-height 1.75; Life story 1rem at 1.85, justified): prose.
- **Label** (500 Plex Mono, 0.7 to 0.75rem, uppercase, 0.2em tracking): hero and chapter labels. Plex Mono also sets tags, timeline dates, card links and stat labels.

### Named Rules
**The Serif For Names Rule.** EB Garamond is for names, chapter titles, stat numbers and firsts. Section headings stay in Inter.

## 4. Elevation

The system uses gentle elevation. Cards and photos lift off the page with soft, low-opacity shadows that grow on hover. The Life page is flatter: its collages sit on the background without shadows, except the hover overlay.

### Shadow Vocabulary
- **Card rest** (`--shadow-card: 0 2px 8px rgba(0, 0, 0, 0.06)`): cards and photo grid images.
- **Card hover** (`--shadow-card-hover: 0 8px 28px rgba(0, 0, 0, 0.12)`): cards on hover, paired with a 4px lift.
- **Photo stack** (two-layer shadows up to `0 20px 48px` at 18%): the India hero's tilted photographs.

### Named Rules
**The No New Shadows Rule.** Existing shadows stay. New elements never add a shadow. Depth for new motion comes from opacity and movement, not from new shadows.

## 5. Components

### Buttons
- **Shape:** gently rounded (6px).
- **Primary:** accent fill, white text, 0.75rem by 1.5rem padding, 2px accent border.
- **Hover:** switches to the second accent.
- **Secondary:** transparent with accent text; fills with accent on hover.
- **Life chapter action** ("Take to Ireland Journey"): an outlined accent link in the Ireland chapter of the Life page.

### Chips (Tags)
- **Style:** mono 0.8rem, faint white fill at 5%, 1px border, 20px radius, muted text.

### Cards / Containers
- **Corner Style:** 8px.
- **Background:** bg-alt with a 135deg gradient toward a lighter chapter tone.
- **Shadow Strategy:** card rest and card hover (see Elevation).
- **Border:** 1px in the chapter border color.
- **Internal Padding:** 1.5rem.

### Navigation
- Sticky top bar at about 70px on the chapter background. Serif wordmark on the left. A centred pill chapter toggle (India and Ireland) whose active option fills with the accent. Inter links on the right. At 768px and below the links move into a hamburger menu.

### Experience Timeline
- A vertical line with accent dots. Each entry has a company in sans, mono dates and duration, a role line, context and bullets. Entries reveal as they enter the viewport.

### India Hero Photo Stack
- Two portrait photos with 16px corners, tilted -8deg and 4deg, with sepia at rest. Hovering one straightens it, lifts it 8px, scales it to 1.03 and restores its color.

### Ireland Hero
- A full-bleed video hero with a poster and a dark overlay, with label, name, role and tagline over it.

### The Life Journey (signature component)
- Desktop: a 600vh scroll container with a sticky viewport and a horizontal track of five 100vw chapter panels. Each panel has a 35% collage column and a 65% content column (label, year, title, story, memories, reflection).
- A fixed progress line under the nav shows the current and next chapter names with an accent dot.
- Mobile (768px and below): chapters stack vertically and one chapter card is shown at a time.

### Travel Curtain
- Switching chapters drops a full-screen curtain in the destination's curtain color with a boarding pass and an airplane crossing. View Transitions handle ordinary navigation.

## 6. Do's and Don'ts

### Do:
- **Do** use `var(--color-*)` tokens for every new color.
- **Do** use `--ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`) for every entrance.
- **Do** animate only transform, opacity and clip-path.
- **Do** honour `prefers-reduced-motion: reduce` on every animation, with opacity-only or instant changes.
- **Do** put every new media query in `css/modules/responsive.css`.
- **Do** keep all behaviour in `js/main.js` as guarded init functions.

### Don't:
- **Don't** change layout, spacing, colors, fonts, copy or image order.
- **Don't** turn it into a SaaS landing page or a generic about-me page.
- **Don't** use bounce or elastic animations, or ease-in on entrances.
- **Don't** add tiny uppercase tracked eyebrows to more sections.
- **Don't** add new shadows, colors, fonts or radii.
- **Don't** fade in every heading and paragraph. Motion has to earn its place.
