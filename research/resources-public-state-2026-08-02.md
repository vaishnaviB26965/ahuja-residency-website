# Resources public-state evidence — 2026-08-02

Historical baseline. Posts and the Gallery/FAQ/Testimonial families have since
moved to Payload. The unique Whistleblower Policy remains frontend-owned and its
theme-demo hero was removed. [README.md](../README.md) owns current content
boundaries; the temporary instructions below describe the original reconstruction.

Read-only inspection of the six production destinations under the Resources
navigation established the reconstruction baseline. No WordPress settings or
content were changed.

| Destination | Production route | Observed public state |
| --- | --- | --- |
| News | `/blogs/news/` | 9 news cards in a three-column desktop archive |
| Gallery | `/our-gallery/` | 48 Hotel & Suites images and 11 Service Apartments images behind two tabs; image links open a lightbox |
| Blogs | `/blogs/` | 9 posts on page one with archive pagination through page six |
| Testimonials | `/testimonials/` | 6 vertically stacked guest quotes with one supporting image |
| FAQs | `/faqs/` | 13 Hotel & Suites and 6 Service Apartments disclosure items in separate accordion groups |
| WhistleBlower Policy | `/whistleblower-policy/` | 7 policy sections with email and written reporting channels |

The shared production visual pattern is an image or gradient hero beneath the
overlay desktop header, followed by route-specific content and the common site
footer. Gallery, Testimonials, and FAQs also use the shared contact section.

Temporary reconstruction boundaries:

- Public copy and media remain hardcoded until approved records are imported into
  Payload and Ahuja-owned media storage.
- Blog detail routes and archive pagination were completed from a safe frontend
  snapshot on 2026-08-04; see `blogs-public-state-2026-08-04.md`. The nine News
  detail routes were completed from a separate safe frontend snapshot on the same
  date; see `news-public-state-2026-08-04.md`. No article link falls back to the
  WordPress site.
- The Whistleblower Policy hero currently comes from the same third-party theme-demo
  asset used by production and must be replaced with an approved Ahuja-owned Media
  record.
