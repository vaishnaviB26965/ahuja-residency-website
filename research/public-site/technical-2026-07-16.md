# Technical snapshot — 2026-07-16

Public evidence only. Validate again before making implementation or security claims.

## Observed stack

- Hostinger with LiteSpeed
- PHP 8.2.30
- WordPress 7.0.1
- TemPlaza Kamper commercial theme with a `kamper-child` customization layer
- Elementor 3.33.0
- Slider Revolution 6.7.23
- WP Rocket 3.21.3
- Redux 4.5.8
- Yoast SEO sitemap
- TranslatePress English/Japanese routing
- Contact Form 7 and reCAPTCHA

The public crawl exposed asset paths for 16 plugin families. Additional metadata
identified Yoast SEO, WP Rocket, and Redux. See
`wordpress-components-2026-07-16.csv` for the dated inventory and apparent roles.
This cannot reveal backend-only plugins.

This is a customized WordPress theme implementation, not Wix and not a ground-up
custom application. Public assets do not reveal how much PHP in the child theme is
bespoke.

## Booking handoffs

Rendered browser tests found a `Book Now` flow on all 16 hotel property pages:

- 12 hand off to `bookmystay.io`
- 4 hand off to Sabre SynXis at `be.synxis.com`, all under chain ID `34682`

The 25 serviced-apartment pages expose enquiry behavior but no equivalent rendered
booking form. See `booking-handoffs-2026-07-16.csv` for property mappings.

## Delivery and page weight

- Homepage HTML: about 949 KB from a direct request.
- Crawl median HTML: about 240 KB.
- Search-listing HTML: about 1.45 MB.
- Crawl median: 97 script elements and 36 stylesheets per page.
- Mobile browser test after triggering lazy content: about 17.65 MB transferred
  across 250 resources; images accounted for about 16.5 MB.
- The same browser run took about 26 seconds in the test environment.

These are lab observations, not field Core Web Vitals.

## Third-party runtime requests

Observed domains include Google Tag Manager/Analytics/Ads, Google reCAPTCHA,
Facebook, Microsoft Clarity/Bing, Google Fonts, and Icons8.

## Cookies and consent

The sampled public homepage source loaded Google Tag Manager, Meta Pixel, Microsoft
Clarity, and reCAPTCHA code but exposed no recognizable consent-management platform
or cookie-policy page. Popup Maker also declares cookies that remember closed popups;
those are interface state, not privacy consent.

This observation is location- and date-specific. A region-targeted banner or tags
injected through the private Tag Manager container may not be visible in this test.
Authenticated access must establish the complete cookie/tag inventory, purposes,
retention, recipients, consent defaults, withdrawal behavior, and privacy notices.

## Response headers

The sampled homepage returned:

- `content-security-policy: upgrade-insecure-requests`

The response did not expose HSTS, X-Frame-Options, X-Content-Type-Options,
Referrer-Policy, or Permissions-Policy headers. This is not a penetration test.

## Risks to investigate

- Large HTML and media payloads
- High script and stylesheet counts
- Public disclosure of CMS/plugin versions
- Broad public WordPress REST namespace exposure
- Multiple marketing and tracking vendors
- Dependency and patch-management burden
- Consent behavior and privacy coverage for analytics/advertising scripts
- Backup, restore, monitoring, and incident practices
