# Preliminary design typography evidence — 2026-09-01

Historical visual evidence, with follow-up through September 2. The stale local
database mentioned at the end was replaced by a verified isolated restore on
September 3; see the [design-system record](preliminary-design-system-2026-09-01.md).
Use [ROADMAP.md](../ROADMAP.md) for remaining design work.

## Purpose

Record the evidence and review boundary for the first high-leverage change derived
from the unfinished preliminary designs supplied outside the repository. The design
files are visual input, not an authoritative content source. This slice does not
remove or replace current copy, images, routes, links, interactions, or CMS data.

## Implemented review slice

- English display: Newsreader, variable weight with optical sizing.
- English body and interface: Archivo, variable weight.
- Japanese display: Latin glyphs remain Newsreader; Japanese glyphs fall through to
  the self-hosted Shippori Mincho 400 face.
- Japanese body and interface: Latin glyphs remain Archivo; Japanese glyphs use the
  native Gothic stack, preferring an installed Noto Sans JP, followed by Hiragino
  Sans, Yu Gothic, and Meiryo.
- Homepage scale: 38–80 pixel hero display, 30–46 pixel major section display,
  15.5–17.5 pixel primary body copy, 19–22 pixel card display, and 11–13 pixel
  labels and actions.
- Scope: shared header, mobile navigation, footer, homepage, and shared homepage call
  to action. Colors, component geometry, content, and information architecture remain
  unchanged.

## Performance choice

The first Japanese implementation loaded both Shippori Mincho and Noto Sans JP as
webfonts. A cold representative Japanese page loaded 1,177,020 bytes of guest font
assets: 35,240 bytes of Archivo, 132,148 bytes of Newsreader, 165,932 bytes of
Shippori Mincho, and 843,700 bytes of Noto Sans JP.

The current MVP implementation keeps Shippori Mincho for display text but returns
Japanese body and interface text to the native Gothic stack. The same page then
loaded 333,320 bytes across Archivo, Newsreader, and Shippori Mincho, removing the
843,700-byte Noto Sans JP transfer. This is the smallest implementation that preserves
the proposed Japanese editorial voice without imposing the measured CJK sans cost.

## Verification completed

- Compared the current public homepage at 1280 and 390 pixels before implementation.
- English and Japanese homepages and the AR Suites Sohna Road Property rendered from
  the current Preview CMS data at 390, 768, and 1280 pixels with meaningful content,
  the intended font stacks, no framework error overlay, and `scrollWidth` equal to
  the viewport width.
- The 390-pixel mobile drawer opened with the larger navigation treatment and no
  overflow. The homepage hero advanced between timed states, and the Property
  carousel pause and navigation controls remained operational.
- The separately routed Web Stories preserve their existing Jost and Marcellus
  treatment. Review caught and removed stale variable names that had caused those
  downloaded fonts to fall through to the browser default after the shared token
  change; computed body text now resolves to Jost again.
- English guest font transfer on the representative page was 167,388 bytes.
- Japanese hybrid guest font transfer on the representative page was 333,320 bytes.
- The compiled font library contains 79 KiB of Archivo assets, 240 KiB of
  Newsreader assets, and 3,614 KiB of Shippori Mincho assets split across 122
  Unicode-range files; the representative Japanese page requested only the
  165,932 bytes of Shippori ranges needed by its text.
- `pnpm lint`, `pnpm typecheck`, the 159-test Node suite, locale audit, and route
  audit passed during the slice.
- The full production build completed against the current Preview CMS data, including
  compilation, TypeScript, page-data collection, and all 325 generated pages.

## Review outcome and next boundary

The typography MVP is approved as the first reviewable visual slice. It does not
authorize removing content or applying the new sizing across unrelated page families.
Review and extend one family at a time as the remaining designs become complete.

The later side-by-side review restored the established Jost body and Marcellus
display faces to the clean and explicit `current` experience. Archivo and Newsreader
now apply only to `design=new`; Japanese current mode retains its native Gothic and
Mincho stacks, while Japanese new mode keeps the Archivo, Newsreader, and Shippori
direction recorded above. An initial query marker selects the correct new-mode font
variables before paint and is removed after the shared review control hydrates. The
2026-09-02 desktop and 390-pixel checks confirmed the independent computed stacks,
no horizontal overflow, and no framework error. Lint, typecheck, all 172 Node tests,
and the locale and route audits passed on Node 24 after integration.

The older local development database still predates several migrations. Its guarded
upgrade correctly stops before removing persisted thumbnail metadata; do not bypass
that data-loss protection. This visual review therefore used the current Preview
database read-only with Payload schema push disabled.
