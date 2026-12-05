---
name: Alex Sparkes Portfolio
description: An overcast-paper and ink portfolio in two modes, set in Archivo (condensed) and Lexend Deca.
colors:
  primary: "#171717"
  on-primary: "#FAFAFA"
  secondary: "#575757"
  neutral: "#ECEDE8"
  surface: "#E3E5DE"
  border: "#CED0C8"
  dark-neutral: "#000000"
  dark-surface: "#141414"
  dark-primary: "#FAFAFA"
  dark-secondary: "#A3A3A3"
  destructive: "#EF4444"
typography:
  display:
    fontFamily: Archivo
    fontSize: 9.375rem
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: -0.005em
  h1:
    fontFamily: Archivo
    fontSize: 4.5rem
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: -0.005em
  h2:
    fontFamily: Lexend Deca
    fontSize: 1.5rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.015em
  body-md:
    fontFamily: Lexend Deca
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.7
  label-sm:
    fontFamily: Lexend Deca
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.4
rounded:
  sm: 4px
  md: 6px
  lg: 8px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  section: 120px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 12px
  button-primary-hover:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-primary}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.lg}"
    padding: 20px
  tag:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 8px
---

## Overview

A personal portfolio for a games and web developer. Heavy, condensed Archivo
sets the tone: industrial, like equipment labels and ship signage from the
worlds Alex builds, and always used for names and section titles.
Lexend Deca carries everything that needs to be read. The interface stays quiet
so the work (SINSTRUCK, client sites, photography) leads.

There are two modes. Light is overcast paper (a cool, grey-green bone, like daylight through fog) with near-black ink. Dark is true black
with off-white ink. Both are monochrome: the only colour on the page comes from
project screenshots and photographs.

## Colors

The palette is a single ink on two grounds. There is no accent hue; emphasis
comes from weight, size, and inversion (ink and paper swapping places).

- **Primary (#171717):** ink for headlines, body text, filled buttons and tags.
  In dark mode it flips to #FAFAFA.
- **Secondary (#575757):** muted text such as captions, dates and metadata.
  Darkened from the original 45% lightness so it passes AA on the warm paper.
  #A3A3A3 in dark mode.
- **Neutral (#ECEDE8):** the paper ground. A cool overcast bone, deliberately
  not white, so daylight mode reads as the same foggy world as dark. Pure black (#000000) in dark mode.
- **Surface (#E3E5DE):** cards and hover rows, one step deeper than the ground.
  #141414 in dark mode.
- **Border (#CED0C8):** hairlines. Layout dividers use ink at 14% opacity so
  they read on both grounds.
- **Destructive (#EF4444):** reserved for error states only.

Tokens live in `styles/globals.css` as HSL custom properties (`--background`,
`--card`, `--muted-foreground` and so on). The hex values above are their
rendered equivalents.

## Typography

Two families, loaded with `next/font`: Archivo (display) and Lexend Deca
(text). Do not add a third.

- **Display and h1 (Archivo, condensed):** names and section titles, set at
  weight 800 and the narrowest width (`font-stretch: 62%`, Archivo's `wdth`
  axis) through the `type-display` class and the `t-section` utility. Tight
  leading, near-zero tracking. It was chosen over Libre Bodoni because its
  even, heavy strokes stay legible in the hero fog where hairlines vanish.
  The share image uses static Archivo Narrow, since its renderer can't use
  variable axes. Display is reserved for the hero name (up to 150px, fluid), the site's
  signature; section titles stop at 4.5rem. Headings use balanced wrapping.
- **h2 (Lexend, 600):** sub-sections, card titles, experience roles.
- **Body (Lexend, 17px / 1.7):** capped at 62ch for comfortable measure.
- **Label (Lexend, 14px):** tags, dates, status, captions.

Type scale utilities: `t-section`, `t-sub`, `t-body`. Use them instead of
re-specifying sizes per component.

## Layout

A single centred column, `wrap`, 72rem max with 20px gutters on mobile and 32px
from 640px up. Sections are separated by `section-y` (fluid 64 to 120px). Group
related content tightly (8 to 16px) and separate distinct groups generously.
Space above a heading is larger than space below it.

Work is grouped by importance: one wide lead card for the featured project, a
two-up row for other featured work, then a three-column grid for the rest.
Experience is a divided list, not cards.

## Elevation and Depth

Mostly flat, under a faint film grain. Depth comes from surface colour (paper, then card) and hairlines,
not shadows. Interactive cards stay in place on hover (a lift moves the card
out from under the pointer and makes it flicker): the border darkens, the
image zooms slowly inside its frame, the title draws a fine underline and the
corner arrow badge inverts. No glow, no coloured halos, no hard offset shadows.

## Shapes

Radius is 8px for cards and images, 4 to 6px for small controls, and full pills
for buttons, tags and skill chips. The photograph of Alex is a circle. Nothing
else is circular.

## Components

- **Button (primary):** pill, ink fill, paper text. Hover softens to secondary.
  Secondary buttons are the same pill with a hairline border and no fill.
- **Card:** project cards use the surface colour with an image at a fixed aspect
  ratio, a condensed Archivo title, outlined stack tags and a one-line status and year.
  Never nest cards inside cards. Work is grouped: the game leads as a wide
  card, then "Websites for businesses" (built through Heuro Studios, with a
  link to heuro.studio/contact), then side projects.
- **Tag and chip:** pill shaped and outlined (hairline border, 12px Lexend).
  Skill chips invert on hover; stack tags on cards are static.
- **Navbar:** one opaque bar with a hairline under it, the same at every scroll
  depth (no blur, shrink or floating pill). The AS mark and "Alex Sparkes" in
  Archivo on the left; plain Lexend words (Work, Gallery, Contact) on the right
  draw a 1px underline on hover, and the current page holds a 2px bar. Social
  links and the theme toggle are bare icons, no discs. The mobile menu is a
  full-screen opaque sheet with the words set large in condensed Archivo.
- **Footer:** the close of every page and the `#contact` anchor. A "Say hello"
  sign-off that routes projects to Heuro Studios and everything else to email,
  two short link columns, a copyright row, then "SPARKES" set across the full
  width in condensed Archivo, sinking off the bottom edge into a soft glow.
- **Lightbox:** one shared component (`components/ui/lightbox.tsx`) for every
  image that opens larger: project lead images and screenshots, the gallery and
  the home contact sheet. Near-black backdrop; the image fades and scales in.
  Click anywhere off the image, press Esc or swipe down to close; arrows,
  side buttons or a sideways swipe to move. Focus is trapped while open and
  returns to the thumbnail on close.
- **Press:** coverage is Heuro's story, so it lives as an "In the press" row on
  the Heuro Studios company page (`data/press.json`), not on the home page.
- **404:** the hero's fog over a huge condensed 404, "Lost in the fog".
- **Focus ring:** 2px outline in ring colour, 3px offset, on every interactive
  element. Never remove it.
- **Browser surfaces:** text selection inverts (ink on paper becomes paper on
  ink).

## Do's and Don'ts

- Do keep the page monochrome and let imagery supply the colour.
- Do use condensed Archivo for names and section titles only, Lexend for everything else.
- Do respect `prefers-reduced-motion`. The page has two authored moments: the
  hero (the name decodes letter by letter like a radio signal tuning in, under
  drifting WebGL fog that the pointer clears like a lantern, a nod to
  SINSTRUCK) and the home-page contact sheet (photos sit in black and white and
  develop into colour on hover or focus). Everything else only answers the
  pointer.
- Do keep the film grain: one fixed layer over the whole site, about 6 to 7%
  opacity, shifted in steps, static under reduced motion.
- Do write copy in Alex's voice and keep claims factual. Never add the title
  "CTO" anywhere on the site.
- Do route project and client enquiries to Heuro Studios
  (heuro.studio/contact); roles, press and questions go to Alex's email.
- Don't add an accent colour, gradient text, or decorative glass blur.
- Don't put an eyebrow label above a heading or number the sections.
- Don't use the same entrance animation on every section.
- Don't lift cards on hover, add heavy shadows, or nest cards.
