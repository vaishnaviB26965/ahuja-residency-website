# Designer handoff comparison — September 24, 2026

## Scope and evidence

Compared `/Users/akshay/Downloads/design_handoff_ahuja_residences/` with
`/Users/akshay/Downloads/AR preliminary designs/` and the current repository
working tree. Read the handoff instructions, tokens, page markup, interaction
logic, shared styles and data; compared asset hashes and relevant implementation.
This is a source and content audit, not a fresh rendered browser verification.

The comparison includes the existing, uncommitted September 15 work described in
[the page structure audit](design-page-structure-audit-2026-09-15.md), including
separate Story and Team pages. That work has not been replaced or committed by
this assessment. Delivery follow-ups belong to [ROADMAP.md](../ROADMAP.md).

The handoff calls itself approved. This records the designer's intended direction;
it does not establish approval to remove `?design=new`, change clean URLs, publish
unverified claims, or reverse recorded product decisions.

## What arrived

- Twelve page templates, shared header/footer, a visual Design System page,
  `tokens.css`, `tokens.json`, and detailed implementation guidance.
- The newly supplied page template is Thank-you. The application already has a
  `/thank-you/` route; this is a new presentation for an existing route.
- All **51 supplied images are byte-identical** to the earlier pack. No images
  were added, removed or replaced. This does not resolve the outstanding Dining
  replacement image or supply a larger Events banquet master.
- Every existing page/shared-shell HTML file changed, although some changes are
  only font-variable substitutions. `support.js` is unchanged and remains a
  preview runtime, not application code to import.
- `data.js` mainly changes spelled-out room counts to digits for HAYs, Golf Course
  Road and Sohna Road. It is not a new verified inventory source.
- There are **40 literal `TO VERIFY` occurrences** in the page templates, plus
  other placeholder links and prices. Visual completeness is not content or
  integration readiness.

## Design system versus the implementation

The font families remain **Newsreader and Archivo**. The application already
self-hosts them and scopes the redesigned faces through `design-fonts.css`, with
a Japanese display fallback. Keep this foundation.

The main typography change is **display weight 400 instead of 300**, with more
sentence-case labels at 13.5px and less uppercase tracking. The intended title
tiers are photo heroes up to 60px, plain page titles up to 46px, property titles
up to 56px and section headings up to 38px. Several current new-mode components
still explicitly use light headings, including Home, About, Dining, Gurugram and
Property. The handoff also defines body sizes, spacing, borders, focus rings,
touch targets and image hover treatment.

The navy/cream/stone palette mostly already matches. The useful work is to map
the new semantic tokens into a shared **new-design-scoped** layer and remove
superseded duplicated values. Copying the supplied `:root` wholesale would risk
changing the clean-URL experience. A new component framework or CMS replacement
is not warranted.

The navigation collapses at **1180px** in the handoff, compared with **1100px** in
the current new shell. The handoff keeps the utility bar until 860px, specifies
108×54px logos below 560px and uses expandable mobile navigation sections.
Retain existing keyboard, focus and Escape behavior when adapting the menu.

## Page-by-page update map

| Area | Handoff difference | Implementation implication |
| --- | --- | --- |
| Home | Removes “Since 1982” and “For companies” overlines; sentence-case press/stay labels; Dining CTA becomes “See the restaurants”; heavier headings. | Apply supported copy and type changes. “Eight cities. Book a room by the night, or ask for a monthly rate.” is unchanged. No new Dining image was supplied. |
| All Stays | Removes prototype List/Map toggle and map panel; retains richer filters. | Current app never implemented that map toggle. Keep working CMS filters; additional amenity/neighbourhood behavior still needs reliable data. |
| Property | Adds booking/price/contact row beneath the title; deduplicates amenities and replaces collapsed content on expansion; removes placeholder map and fake reviews. | Reuse real property and booking data. Use verified review links. Do not replace working location data or introduce prototype prices/room-selection promises. |
| Restaurants | Removes two uppercase overlines; sentence-case Café labels; heading weight changes. | Align presentation. Table-booking prototype remains without an approved delivery contract; keep the supported contact action. |
| Events | Heavier headings and small punctuation changes; same photos and main composition. | Refine existing page; capacity/support claims still require their existing content verification. |
| Long Stays | Typography, case and punctuation changes. | Does not resolve the individual long-stay versus company managed-housing flow or form delivery contract. |
| Gurugram | Mostly typography; same composition. | Does not resolve neighbourhood/inventory claims or justify restoring deferred Destinations navigation. |
| Story | Sentence-case section labels and heavier headings; still contains Sister Companies. | Story/Team separation already exists. Sister Companies placement conflicts with the recorded meeting decision; see below. |
| Team | Sentence-case role labels; inline “Know more”/“Less” biography expansion. | Existing working version uses previews and accessible full-profile dialogs. Reuse the roster; treat expansion behavior as an explicit presentation change. |
| Help | Adds direct contacts for seven apartment locations, hotel reservations and banquets. | Reuse the existing contact directory. Resolve the Ahmedabad number conflict before publishing it. |
| Blog | Heading weight and title punctuation; filters remain in the prototype. | Retain full publication dates and contained cover artwork. Topic/month filters are still P2. |
| Thank-you | New centered confirmation layout, next steps and topic-specific contact choices. | Adapt the existing route. Only confirmed submissions may produce a delivered-enquiry receipt; query parameters are not evidence of delivery. |
| Header/footer | Accordion mobile navigation and new responsive thresholds. Footer copy is effectively unchanged. | Use verified local routes and approved V1 navigation. Preserve current accessibility rather than porting prototype logic directly. |

## Conflicts and incomplete details

These findings are inputs to reconciliation, not newly approved product decisions.

1. **Typography rules contradict some templates.** The home hero still has an
   80px maximum and a nested weight-300 element despite the stated 60px/400 rule.
   Long Stays uses a 60px title despite being classified as a plain-header page.
   Establish page-specific exceptions before normalizing every heading.
2. **The muted contrast claim is incorrect.** `#737B85` on `#F5F4F1` calculates to
   approximately **3.90:1**, below the stated 4.5:1 target for normal text. Use an
   accessible color for small captions and labels rather than copying that claim.
3. **Some prototype controls violate its own minimum size.** Home guest controls
   are 28px and Property guest controls 26px, versus the stated 44px target. The
   home search also retains a large shadow despite the shadow restriction.
   The shared stylesheet adds 64px bottom padding to all narrow pages, whereas
   the guidance associates that space with pages that actually have a fixed bar.
4. **Sister Companies placement conflicts with meeting feedback.** The supplied
   Story template retains it; the current working version places it below Team,
   per the September 13 decision. Retain the recorded placement until superseded.
5. **Some actions remain outside approved V1 scope.** Destinations navigation,
   richer Blog filters, Manage Booking, bare WhatsApp links and prototype forms
   do not become implemented integrations merely because they appear here.
   Existing roadmap decisions and delivery contracts still govern them.
6. **Contact data needs reconciliation.** The handoff gives Ahmedabad's Dharmesh
   `+91 99108 09659`; `src/content/contact/en.json` gives `+91 78389 47410`.
   The office landline `+91 124 717746` also needs confirmation. In this new Help
   template, visible phone digits match their `tel:` targets; the README's older
   warning about display/link mismatches does not describe the current markup.
7. **Thank-you is not a working receipt contract.** The prototype can fabricate
   an `AR-` reference from the current timestamp and read a guest name from the
   URL. Use actual submission results and an appropriate reference; avoid putting
   guest details in URLs by default. The promised response time is unverified.

## Proposed implementation order

1. Map shared new-design tokens and reconcile Home typography/labels as the first
   reviewable slice. Resolve the hero-scale exception and contrast issue; preserve
   the current-design styles and Japanese fallbacks.
2. Adapt the new header's breakpoints and mobile accordion using existing routes,
   approved navigation and accessible interaction behavior.
3. Align the remaining page typography, exact supported editorial copy and
   composition. Preserve prior image fixes, including complete logos and Blog
   artwork. Decide Team expansion behavior without recreating its content model.
4. Refine Property presentation and amenities using current data/provider
   contracts. Add Help's direct contacts from the existing directory once the
   conflicting numbers are resolved.
5. Implement the Thank-you presentation separately from enquiry delivery work;
   retain the existing roadmap gates for booking, forms and other integrations.

Each slice should close with a cleanup and code review, followed by comparison
against the served handoff at corresponding viewports. Check new and current
designs, English/Japanese wrapping, narrow/mobile/tablet/desktop layouts, the
1180px navigation boundary, 200% text enlargement, image crops and complete
interactive states. Exercise real local routes and handoffs without submitting
test bookings or enquiries to shared production services.

## Assessment outcome

This is a refinement of the existing redesign with a much clearer style contract,
not a site rebuild. This assessment changes documentation only. No application
changes or new browser-test claims are included; the existing working tree has
been preserved. The next reviewable slice is the scoped token/typography pass.
