# Technical snapshot — 2026-07-16

Public evidence only. Validate again before making implementation or security claims.

## Observed stack

- Hostinger with LiteSpeed
- PHP 8.2.30
- WordPress 7.0.1
- Elementor 3.33.0
- Slider Revolution 6.7.23
- WP Rocket 3.21.3
- Redux 4.5.8
- Yoast SEO sitemap
- TranslatePress English/Japanese routing
- Contact Form 7 and reCAPTCHA

The homepage references at least 15 plugin families, including Elementor,
Templaza/UIPro, Advanced Product, Slider Revolution, Contact Form 7, MakeStories,
testimonials, popups, careers, translation, and UTM tracking.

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

