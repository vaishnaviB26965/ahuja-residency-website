# Other Services production baseline

Captured: 2026-08-02; expanded visual audit: 2026-08-03

This is dated reconstruction evidence for the three routes grouped under the public
site's **Other Services** navigation. It records only guest-visible GET responses and
responsive behavior; no production form was submitted and no WordPress content or
settings were changed.

## Shared behavior

- Routes: `/managed-housing/`, `/partner-with-us/`, and
  `/hospitality-services/`.
- All three pages use the same 400px desktop hero image,
  `wp-content/uploads/2025/01/3-2.png`, with the primary navigation overlaid.
- At 1440px, full-width content bands use 40px side insets. At the production
  navigation breakpoint below 1366px, the same bands retain the 40px inset but use
  taller intermediate-desktop spacing than the wide layout. This breakpoint-specific
  geometry must not be inferred from the 1440px capture.
- The recurring feature layout uses roughly equal image/copy columns, no inset white
  card or shadow, and measured vertical padding that varies by breakpoint. The
  observed fills are `#e3e7af` (green), `#bbd5e9` (Managed Housing blue), and
  `#b9d5e8` (Partner With Us blue).
- At a 390px viewport, the production header is 114px high, heroes are 300px high,
  content becomes a single column, and the header switches to its mobile-menu
  control. Desktop heroes are 400px high.
- The desktop overlay header changes to a white fixed header after the page scrolls.
- The current production pages end with a contact CTA and the central phone number
  `+91 8899770770`.

## Managed Housing

- Introductory promise: fully managed, company-dedicated guest houses with no shared
  occupancy by other companies or guests.
- Supporting sections: customized housing and short- or long-term corporate housing.
- The page currently displays a Contact Form 7 form for name, email, contact number,
  service type, and message. The destination, retention behavior, and failure states
  were not observable without submitting guest data.
- At 1440px the form is a 660px column. Text controls are 50px high, the message is
  100px high, and controls use a square `#e8e8de` fill rather than a surrounding
  panel. At 390px the form is 350px wide with the same control heights.
- At 390px, the label band is 80px high and the lead/form section begins at page
  offset 524px. The first two feature bands are 766px and 802px high, separated by
  40px, and the final contact band is 744px high after a 20px gap.
- At 1280px, the label and lead/form sections are 50px and 538px high. The first
  control is at x=650px in a 580px-wide form. The two feature bands are 507px and
  560px high; the final contact band is 620px high.
- Visible content imagery comes from
  `WhatsApp-Image-2024-07-12-at-12.05.14.jpeg` and `Copy-of-1.9-scaled.webp`.

## Partner With Us

- Introductory content presents Ahuja Residences' operating history and portfolio.
- The Ahuja Difference lists extensive portfolio, prime locations, tailored
  experiences, operational excellence, and strong brand reputation.
- Five partnership reasons are shown: proven track record, operational excellence,
  marketing and distribution, sustainable practices, and collaborative approach.
- The Difference section is a full-width blue band with one featured item at left
  and a 2-by-2 item grid at right. The partnership reasons are green rectangular
  cards in a 3-plus-2 desktop grid; they are not dark blue cards.
- The page shows three leadership profiles: Rashmi Ahuja, Jaideep Ahuja, and Kanika
  Ahuja. The public controls labeled “Know More” use `#` links backed by page scripts,
  so the reconstruction routes the user to the already-built local team section.
- A Contact Form 7 form is also displayed here; its operational destination remains
  unverified for the same reason as the Managed Housing form.
- At 390px, the lead/form, Difference, partnership-reasons, leadership, and contact
  sections measure 1012px, 1457px, 1746px, 2154px, and 815px respectively. The five
  partnership cards measure 291px, 291px, 322px, 291px, and 291px, with 20px gaps.
- At 1280px, the lead/form section is 518px high, the Difference band is 700px, and
  the partnership cards form 303px rows in a 1180px-wide grid.

## Hospitality Services

- The page identifies nine Lime Property Care Services offerings, covering turnkey
  renovation, civil works, HVAC, electrical safety, plumbing, finishing, pest and
  safety controls, air quality, and facilities management/cleaning.
- The nine offerings render as individual white cards with 20px corner radii. At
  desktop they form three 360px-wide columns with 30px horizontal and 40px vertical
  gaps. At 390px they form one 350px-wide stack with centered icon, title, and body
  and 30px gaps.
- The measured 390px card heights are 291px, 268px, 291px, 291px, 291px, 287px,
  304px, 291px, and 341px. The enclosing services section is 3083px high. At 1280px,
  the three rows measure 235px, 232px, and 259px inside a 988px section.
- Property and asset management is presented in three sections: property maintenance,
  tenancy management, and tailored solutions.
- At 390px, the green asset-management heading is 180px high; the three feature
  bands are 719px, 794px, and 764px with 40px gaps after the first; the contact-card
  block is 620px and the final contact band is 744px. At 1280px, the corresponding
  heading is 200px, while the final contact-card and contact bands are 226px and
  620px.
- Public direct contacts are Bhanu Pratap (`+91 96506 96920`), Sunil Verma
  (`+91 96506 96930`), and `info@limepropcare.com`.

The canonical crawl metadata and complete URL/media inventories remain in
`pages.csv` and `media.csv`; this note records only the additional live visual and
interaction checks needed for this implementation slice.
