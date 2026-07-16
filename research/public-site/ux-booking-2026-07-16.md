# UX and booking snapshot — 2026-07-16

Public static and browser-based observations. No forms were submitted.

## Navigation and discovery

- Main navigation covers the brand, accommodation, restaurants/banquets, other
  services, resources, careers, contact, and language selection.
- The homepage property search filters by location and stay length.
- Stay-length values mix units and overlap (`1 Month`, `1 Month +`, `10+ Days`).
- The homepage contains 519 links and 45 form controls in the rendered DOM.
- The homepage has no H1.
- English and Japanese hreflang links are present.

## Enquiry and booking behavior

- Homepage search submits to `/blogs/search-listing/` using the `ap_product` post type.
- Public property calls to action use `#modal-enquiry`.
- Property pages label modal content `Book This Tent`, indicating template leakage.
- A sampled property page contained duplicate `id="modal-enquiry"` elements.
- All 16 hotel pages expose a rendered date/guest form that hands booking off-site:
  12 to BookMyStay and four to Sabre SynXis.
- All 25 serviced-apartment pages expose enquiry behavior without that booking form.
- Homepage contact form asks for name, email, phone, booking date, and query.
- Event form asks for name, phone, email, location, attendees, event date, event type,
  and details.
- Careers leave the site for Zoho Recruit.
- WhatsApp is a prominent external contact path.

The exact handoff mapping is in `booking-handoffs-2026-07-16.csv`. The destinations
are generated after form submission, so the static link crawl did not expose them.
Public evidence still does not establish how either provider connects to the PMS,
channel manager, payments, CRM, or the source of rates and availability.

## Mobile browser observation

- The page fit a 390-pixel viewport without horizontal overflow.
- No immediate page or console errors were observed.
- Content loaded after scrolling, but the resulting page was long and media-heavy.
- The interface uses many repeated cards, sliders, calls to action, and content blocks.

## Questions requiring private access

- What counts as a direct booking today?
- Where do search and property CTAs hand off operationally?
- Which enquiries reach reservations, CRM, or individual properties?
- What are form completion and booking conversion rates?
- Which booking, PMS, channel-manager, and payment products are contracted?
- Which fields and flows are mandatory under those providers' APIs?
