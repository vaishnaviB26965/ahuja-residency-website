# Preliminary design-system evidence — 2026-09-01

## Purpose

Record the recurring visual patterns in the unfinished HTML designs supplied outside
the repository and define the boundary of the first component migration. The HTML is
design evidence only: it is not a content source, production implementation, or
responsive specification. Current guest copy, media, routes, CMS data, and
interactions remain authoritative until each later slice is reviewed.

## Design inventory reviewed

The pass covered the standalone header and footer, the large redesign board, and the
Home, All Stays, Property, Long Stays, Gurugram destination, Restaurants, Events,
News, Story, Team, and Help page compositions. Every full page was rendered at
1440 by 900 pixels and the page compositions were also checked at 390 by 844 pixels.

The desktop files consistently express one visual language, but they remain
exploratory. Some desktop compositions clip content at the right edge. The mobile
files are not an implementation baseline: the Home composition expands to 558 pixels
inside a 390-pixel viewport, and several other pages collapse or clip fixed-width
content even when their document width reports 390 pixels. The durable system below
comes from repeated visual choices, not from copying those layouts or breakpoints.

## Recurring system

| Role | Repeated treatment |
| --- | --- |
| Canvas | Warm off-white `#F5F4F1` |
| Primary ink | Deep navy `#12253C` |
| Action and link | Blue `#123A66` |
| Action hover and accent | Rust `#9C5B3F` |
| Primary copy | Slate `#3C4753` to `#5E6670` |
| Muted copy | `#737B85` |
| Alternate panel | Soft neutral `#E9E8E4` |
| Rule | `#DCDBD5` |
| Display type | Newsreader, commonly weight 300 for major headings and 400 for card headings |
| Interface and body type | Archivo, commonly 14.5–17.5 pixels with 1.6–1.8 line height |
| Labels | Archivo 10.5–11.5 pixels, weight 600, uppercase, 0.14–0.16 em tracking |
| Actions | Archivo 12–13.5 pixels, weight 600, uppercase, 0.06–0.09 em tracking; rectangular solid or one-pixel outline treatment |
| Major heading | Usually `clamp(30px, 3.6vw, 46px)`, 1.1 line height, light negative tracking |
| Page gutter | `clamp(20px, 4vw, 56px)` |
| Section rhythm | Commonly 40–64 pixels vertically |
| Cards | Square corners, restrained surfaces, image crops, and thin rules rather than decorative shadows |

Source frequency supports the palette and type choices: `#DCDBD5` and `#123A66`
each appear 217 times, `#5E6670` 178 times, `#12253C` 148 times, and `#F5F4F1`
73 times. The common fixed text sizes are 14.5, 13, 12.5, 13.5, and 15 pixels.
Across the files, 0.16 em, 0.08 em, 0.06 em, and 0.14 em are the dominant tracking
values. Only two explicit corner radii were found—four and five pixels—which confirms
that rounded cards and pill-shaped text actions are not part of the proposed
direction.

## Implemented component slice

- The homepage now opts into the proposed semantic palette through a scoped
  `home-design-system` boundary. Shared tokens outside that boundary retain their
  current values, so unfinished page families are not restyled implicitly.
- `ActionLink`, `ActionButton`, and `ActionLabel` share one accessible solid-action
  treatment. Existing non-home consumers preserve their current pill treatment;
  inside the homepage scope the same component becomes rectangular and uses the rust
  hover color.
- The old exported CTA class string is deleted after its real consumers move to the
  component.
- Homepage section headings lose the legacy decorative dot and use primary ink.
  Homepage feature, service, Property, and Blog cards use square white surfaces and
  thin rules. Existing content and component responsibilities remain unchanged.
- Sage homepage panels are expressed through their existing semantic tokens and map
  to the proposed soft neutral only inside the homepage scope.

## Local verification

- At 1280 pixels, all 17 rendered homepage action instances resolve to square
  corners and the proposed action blue. The Blog cards resolve to white, one-pixel
  rule surfaces with zero radius.
- At 390 pixels, the homepage document width equals the viewport width. Feature cards
  resolve to zero-radius, one-pixel rule surfaces, and the shared actions remain
  rectangular.
- A representative About-page action outside the homepage scope retains the existing
  pill radius, confirming the palette and geometry migration does not leak into an
  unreviewed page family.
- The running Next.js preview recompiled and served the reviewed routes without a
  visible framework error. `pnpm lint`, `pnpm typecheck`, all 164 Node tests, the
  locale and route audits, and `git diff --check` pass on Node 24.

## Deferred intentionally

- The preliminary mobile layouts, exact fixed heights, and clipped desktop widths are
  not migrated.
- Header, footer, search-field composition, carousel controls, FAQ geometry, imagery,
  and information architecture need their own reviewable slices.
- The observed outlined-action treatment will be added only when an approved slice
  has a real consumer.
- Page-family palette adoption remains opt-in. Remove each scoped compatibility
  boundary only after every current consumer has migrated and passed mobile and
  desktop review.
