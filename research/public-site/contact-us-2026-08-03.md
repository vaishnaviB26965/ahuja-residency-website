# Contact Us production baseline

Captured: 2026-08-03

This is dated reconstruction evidence for the public `/contact-us/` route. It
records guest-visible GET responses and responsive behavior only. No production
form was submitted and no WordPress content or settings were changed.

## Observed structure and behavior

- The page opens with a pale green contact band containing the central reservation
  number `+91 8899770770` and `info@ahujaresidency.com`. At desktop, the primary
  navigation overlays a blue-to-green gradient and becomes a white fixed header
  after scrolling. At 390px, the 114px mobile header precedes the contact band.
- Service-apartment contacts render in a three-column desktop grid and a centered
  single-column mobile list. The visible contacts are Gurugram Japanese, Delhi &
  Noida, Gurugram Non-Japanese, Mumbai, Ahmedabad, Chennai, and Bangalore.
- Hotel contacts are Gurugram, New Delhi, Noida, and Pune. The page presents the same
  central reservation number above this grid.
- The banquet section displays `+91 9311751847` and `+91 9773796460`, followed by
  Gurugram, New Delhi, and Pune location links.
- The corporate-office card and enquiry form form two near-equal desktop columns.
  The form asks for full name, email, contact number, query type, and free-text
  query. Its production destination, consent, retention, and failure behavior were
  not observable without transmitting guest data.
- The page ends with the established sitewide “Let Us Take the Hassle Out” contact
  CTA and footer.

## Reconstruction outcomes and unresolved evidence

- The reconstruction temporarily references the observed production contact-card
  thumbnails and corporate-office image. These remain explicit migration debt until
  approved media is imported into Ahuja-owned storage through Payload.
- The seven contact-card sources are Elementor-generated files under
  `wp-content/uploads/elementor/thumbs/`; the corporate-office source is the direct
  upload `wp-content/uploads/2025/03/about_1.png`. Before migration, match each
  thumbnail to its attachment or approved master, verify that the image still
  represents the displayed city/audience, and import the approved original rather
  than preserving a generated WordPress derivative.
- Two production telephone links did not match their displayed numbers: Mumbai
  linked to `9819302345` while displaying `9220904630`, and Bangalore linked to
  `7428918185` while displaying `9220904013`. The reconstruction uses the displayed
  number for each link so guests do not unknowingly call a different contact.
- The corporate-office line is displayed publicly as `+91-124-717746`; its length is
  unusual and requires owner verification before it is made an interactive phone
  link or migrated into Site Settings.
- The local form is disabled and explains its temporary state before asking for guest
  data. It must remain disabled until its operational owner, routing, privacy,
  retention, spam protection, analytics, and accessible states are approved.

The complete crawl metadata and URL/media inventories remain in `pages.csv` and
`media.csv`; this note records the additional live visual and interaction checks
required for this implementation slice.
