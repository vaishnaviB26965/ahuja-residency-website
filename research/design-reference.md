# Design reconstruction references

Consolidated October 28, 2026. Sources establish design intent; unresolved product,
content and approval work belongs in [ROADMAP.md](../ROADMAP.md#design-approval-and-consolidation).
They do not authorize invented prices, claims, booking controls or provider writes.

## Source artifacts

- Original pack: `/Users/akshay/Downloads/AR preliminary designs/`.
- September handoff: `/Users/akshay/Downloads/design_handoff_ahuja_residences/`.
  Its imagery matches the original pack; it supplied no replacement Dining photo
  or larger banquet master.
- October brand source: `Ahuja Brand Guidelines OP4.pdf`; Regal Blue `#063A72`
  (page 12), Marcellus Regular (page 14), Jost body/subheads (pages 15–16).
  This supersedes September Newsreader/Archivo typography. Japanese fallbacks
  remain in `src/app/design-fonts.css`.
- Separate Managed Housing source:
  `/Users/akshay/Library/Containers/net.whatsapp.WhatsApp/Data/tmp/documents/662267E1-191A-4AF2-B864-CA00D58E0DC6/Ahuja Residences - Managed Housing.html`.
  SHA-256: `d43790664315e8de05313204788161e608e7c97e3fe2aa1532256295065d7bcc`.
  This temporary handoff path may need an owner-supplied copy if unavailable.

## Page mapping

HTML names below are relative to the original pack unless noted; use the
corresponding handoff file when present. Production URLs are comparable source journeys, not fallbacks.

| Target HTML | Local / comparable production path |
| --- | --- |
| `home.dc.html` | `/` |
| `all-stays.dc.html` | `/blogs/search-listing/` |
| `property.dc.html` | Existing Hotel / Service Apartment detail |
| `restaurants.dc.html` | `/food-beverages/` |
| `events.dc.html` | `/restaurants-banquet/` |
| `destination-gurugram.dc.html` | `/gurugram/` (legacy dining/events; combined destination needs approval) |
| `story.dc.html` / `team.dc.html` | `/about-us/` / review-only `/our-team/` |
| `help.dc.html` | `/faqs/` |
| `news.dc.html` | `/blogs/`; News remains separate |
| September handoff `pages/thank-you.dc.html` (no original-pack equivalent) | `/thank-you/`; query strings cannot prove delivery |
| Separate standalone Managed Housing file above | `/managed-housing/` |

Comparable production root: [ahujaresidences.com](https://ahujaresidences.com/).
Append `?design=new` to the local route for review. Clean/current/unknown/repeated
modes retain current behavior; review variants are noindex. Story/Team indexing
and Long Stays retirement are owned by [URL_MIGRATION.md](../URL_MIGRATION.md).

## Retained adaptations

- Preserve verified CMS entities/media and local actions. Fixed artwork uses
  optimized `public/images/redesign-editorial/` assets. No frontend fallback records
  are created to fill an empty CMS.
- Home retains its long composition and six selected real Properties. Home/Help
  reuse CMS FAQs. Repeatable editorial records/media stay in Payload; unique copy
  remains paired frontend content. Review approval is separate from publication.
- Sister Companies stays on Team. Inline biography expansion belongs to the new
  design; current profiles retain their established interaction.
- All Stays dates infer browse stay length rather than live availability. Blog
  topic/month filters and unverified price/guest/map controls remain deferred.
  Telephone/local search/Contact actions replace only approved prototype promises.
- Managed Housing omits the prototype fake send/reference/redirect, 1–3-day reply
  promise, consolidated-invoice claim and unverified meal/cook inclusion. Services
  depend on property/agreed plan. The actual hero photograph is a **dining room**,
  despite the source's garden description. Current real form delivery follows
  [DEPLOYMENT.md](../DEPLOYMENT.md#enquiry-delivery-boundary).
- Long Stays was retired October 7; do not restore its old layout, links or import
  workflow. Persisted retired content/schema remains for compatibility.

Existing `scripts/check-design-system.mjs`, `scripts/check-design-editorial.mjs`
and other focused browser checks are implementation aids. Past successful runs
do not replace remaining visual/content approval or a current release check.
