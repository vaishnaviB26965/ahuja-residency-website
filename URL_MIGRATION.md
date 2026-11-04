# Public URL migration inventory

Canonical production-to-local route outcomes. Keep every indexed identity or give
it an explicit redirect/replacement/retirement; unfinished routes must not fall
back to WordPress or the homepage. Payload Admin/API endpoints are out of scope.

Source: [production sitemap](https://ahujaresidences.com/sitemap_index.xml).
Rebuild: [Vercel site](https://ahuja-residences-website.vercel.app/).
Implementation: `src/i18n/public-routes.txt`, `src/app/(frontend)/` and
`next.config.ts`. **Built** means a local route exists; **Redirect** names its
outcome; **Pending** requires an approved outcome.

Last live sitemap/parity crawl: August 9, 2026; the
[315-row evidence](research/public-site/live-parity-2026-08-09.csv) is historical,
not current deployment status. Route inventory was reconciled September 8; later
aliases and retirement outcomes are recorded below. Story/taxonomy source outcomes
were verified September 1. Refresh live evidence before domain launch.

## Retained production sitemap inventory

### Standard pages (24)

| Production URL | Local equivalent | Status | Outcome |
| --- | --- | --- | --- |
| [/](https://ahujaresidences.com/) | `/` | Built | Production URL is preserved locally. |
| [/careers/](https://ahujaresidences.com/careers/) | `/careers/` | Redirect | Temporary 307 handoff to the approved [PeopleStrong portal](https://ahujaresidencycareers.peoplestrong.com/home); six legacy job outcomes remain pending below. |
| [/blogs/](https://ahujaresidences.com/blogs/) | `/blogs/` | Built | Production URL is preserved locally. |
| [/thank-you/](https://ahujaresidences.com/thank-you/) | `/thank-you/` | Built | Acknowledgement route exists; connect only after a successful validated enquiry submission. |
| [/our-gallery/](https://ahujaresidences.com/our-gallery/) | `/our-gallery/` | Built | Production URL is preserved locally. |
| [/testimonials/](https://ahujaresidences.com/testimonials/) | `/testimonials/` | Built | Production URL is preserved locally. |
| [/booking-confirmation/](https://ahujaresidences.com/booking-confirmation/) | `/booking-confirmation/` | Built | Safe holding route exists; provider-verified confirmation data is not connected. |
| [/managed-housing/](https://ahujaresidences.com/managed-housing/) | `/managed-housing/` | Built | Production URL is preserved locally. |
| [/banquets-and-lawns/](https://ahujaresidences.com/banquets-and-lawns/) | `/banquets/` | Redirect | Permanent compatibility redirect; do not duplicate the legacy page. |
| [/faqs/](https://ahujaresidences.com/faqs/) | `/faqs/` | Built | Production URL is preserved locally. |
| [/restaurants-banquet/](https://ahujaresidences.com/restaurants-banquet/) | `/restaurants-banquet/` | Built | Production URL is preserved locally. |
| [/whistleblower-policy/](https://ahujaresidences.com/whistleblower-policy/) | `/whistleblower-policy/` | Built | Production URL is preserved locally. |
| [/food-beverages/](https://ahujaresidences.com/food-beverages/) | `/food-beverages/` | Built | Production URL is preserved locally. |
| [/new-delhi/](https://ahujaresidences.com/new-delhi/) | `/new-delhi/` | Built | Production URL is preserved locally. |
| [/pune/](https://ahujaresidences.com/pune/) | `/pune/` | Built | Production URL is preserved locally. |
| [/asagao/](https://ahujaresidences.com/asagao/) | `/asagao/` | Built | Production URL is preserved locally. |
| [/cafe-breeze/](https://ahujaresidences.com/cafe-breeze/) | `/cafe-breeze/` | Built | Production URL is preserved locally. |
| [/banquets/](https://ahujaresidences.com/banquets/) | `/banquets/` | Built | Production URL is preserved locally. |
| [/meetings/](https://ahujaresidences.com/meetings/) | `/meetings/` | Built | Production URL is preserved locally. |
| [/gurugram/](https://ahujaresidences.com/gurugram/) | `/gurugram/` | Built | Clean/current preserves Production's Gurugram dining-and-events page. The opt-in `?design=new` accommodation-destination preview is not a permanent information-architecture decision; approval and exit criteria live in `ROADMAP.md`. |
| [/hospitality-services/](https://ahujaresidences.com/hospitality-services/) | `/hospitality-services/` | Built | Production URL is preserved locally. |
| [/about-us/](https://ahujaresidences.com/about-us/) | `/about-us/` | Built | Production URL is preserved locally. |
| [/contact-us/](https://ahujaresidences.com/contact-us/) | `/contact-us/` | Built | URL retained with direct phone/email and office details; the public enquiry form is removed in both languages and designs. |
| [/partner-with-us/](https://ahujaresidences.com/partner-with-us/) | `/partner-with-us/` | Built | Production URL is preserved locally. |

### Properties and property search (42)

| Production URL | Local equivalent | Status | Outcome |
| --- | --- | --- | --- |
| [/blogs/search-listing/](https://ahujaresidences.com/blogs/search-listing/) | `/blogs/search-listing/` | Built | Production URL is preserved locally. |
| [/service-apartments/dlf-crest-sector-54-gurgaon/](https://ahujaresidences.com/service-apartments/dlf-crest-sector-54-gurgaon/) | `/service-apartments/dlf-crest-sector-54-gurgaon/` | Built | Production URL is preserved locally. |
| [/service-apartments/dlf-primus-gurgaon/](https://ahujaresidences.com/service-apartments/dlf-primus-gurgaon/) | `/service-apartments/dlf-primus-gurgaon/` | Built | Production URL is preserved locally. |
| [/service-apartments/vasant-vihar-delhi/](https://ahujaresidences.com/service-apartments/vasant-vihar-delhi/) | `/service-apartments/vasant-vihar-delhi/` | Built | Production URL is preserved locally. |
| [/service-apartments/la-lagune-gurugram/](https://ahujaresidences.com/service-apartments/la-lagune-gurugram/) | `/service-apartments/la-lagune-gurugram/` | Built | Production URL is preserved locally. |
| [/service-apartments/anand-niketan/](https://ahujaresidences.com/service-apartments/anand-niketan/) | `/service-apartments/anand-niketan/` | Built | Production URL is preserved locally. |
| [/service-apartments/emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram/](https://ahujaresidences.com/service-apartments/emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram/) | `/service-apartments/emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram/` | Built | Production URL is preserved locally. |
| [/service-apartments/one49-ahmedabad/](https://ahujaresidences.com/service-apartments/one49-ahmedabad/) | `/service-apartments/one49-ahmedabad/` | Built | Production URL is preserved locally. |
| [/service-apartments/kalhar-blues-greens-ahmedabad/](https://ahujaresidences.com/service-apartments/kalhar-blues-greens-ahmedabad/) | `/service-apartments/kalhar-blues-greens-ahmedabad/` | Built | Production URL is preserved locally. |
| [/service-apartments/ireo-grand-arch/](https://ahujaresidences.com/service-apartments/ireo-grand-arch/) | `/service-apartments/ireo-grand-arch/` | Built | Production URL is preserved locally. |
| [/hotels/ahuja-residency-city-centre/](https://ahujaresidences.com/hotels/ahuja-residency-city-centre/) | `/hotels/ahuja-residency-city-centre/` | Built | Production URL is preserved locally. |
| [/hotels/hays-air-by-ahuja-residences/](https://ahujaresidences.com/hotels/hays-air-by-ahuja-residences/) | `/hotels/hays-air-by-ahuja-residences/` | Built | Production URL is preserved locally. |
| [/hotels/ahuja-residency-parklane/](https://ahujaresidences.com/hotels/ahuja-residency-parklane/) | `/hotels/gurugram/` | Redirect | Owner-approved retirement; permanent redirect to remaining Gurugram hotels. |
| [/service-apartments/mahindra-luminare/](https://ahujaresidences.com/service-apartments/mahindra-luminare/) | `/service-apartments/mahindra-luminare/` | Built | Production URL is preserved locally. |
| [/service-apartments/central-park/](https://ahujaresidences.com/service-apartments/central-park/) | `/service-apartments/central-park/` | Built | Production URL is preserved locally. |
| [/service-apartments/suncity-platinum-towers/](https://ahujaresidences.com/service-apartments/suncity-platinum-towers/) | `/service-apartments/suncity-platinum-towers/` | Built | Production URL is preserved locally. |
| [/service-apartments/the-room-central-park-ii/](https://ahujaresidences.com/service-apartments/the-room-central-park-ii/) | `/service-apartments/the-room-central-park-ii/` | Built | Production URL is preserved locally. |
| [/service-apartments/m3m-golf-estate/](https://ahujaresidences.com/service-apartments/m3m-golf-estate/) | `/service-apartments/m3m-golf-estate/` | Built | Production URL is preserved locally. |
| [/service-apartments/the-metrozone-by-ozone-group-chennai/](https://ahujaresidences.com/service-apartments/the-metrozone-by-ozone-group-chennai/) | `/service-apartments/the-metrozone-by-ozone-group-chennai/` | Built | Production URL is preserved locally. |
| [/service-apartments/shanti-niketan/](https://ahujaresidences.com/service-apartments/shanti-niketan/) | `/service-apartments/shanti-niketan/` | Built | Production URL is preserved locally. |
| [/hotels/ahuja-residency-mayfield-garden/](https://ahujaresidences.com/hotels/ahuja-residency-mayfield-garden/) | `/hotels/ahuja-residency-mayfield-garden/` | Built | Production URL is preserved locally. |
| [/hotels/ahuja-residency-sage/](https://ahujaresidences.com/hotels/ahuja-residency-sage/) | `/hotels/ahuja-residency-sage/` | Built | Production URL is preserved locally. |
| [/hotels/ahuja-residences-gcr/](https://ahujaresidences.com/hotels/ahuja-residences-gcr/) | `/hotels/ahuja-residences-gcr/` | Built | Production URL is preserved locally. |
| [/hotels/ahuja-residency-cybercity-2/](https://ahujaresidences.com/hotels/ahuja-residency-cybercity-2/) | `/hotels/gurugram/` | Redirect | Owner-approved retirement; permanent redirect to remaining Gurugram hotels. |
| [/hotels/ahuja-residency-noida/](https://ahujaresidences.com/hotels/ahuja-residency-noida/) | `/hotels/ahuja-residency-noida/` | Built | Production URL is preserved locally. |
| [/hotels/ar-suites-sohna-road/](https://ahujaresidences.com/hotels/ar-suites-sohna-road/) | `/hotels/ar-suites-sohna-road/` | Built | Production URL is preserved locally. |
| [/hotels/ar-suites-jewels-royale/](https://ahujaresidences.com/hotels/ar-suites-jewels-royale/) | `/hotels/ar-suites-jewels-royale/` | Built | Production URL is preserved locally. |
| [/hotels/ahuja-residency-sunder-nagar/](https://ahujaresidences.com/hotels/ahuja-residency-sunder-nagar/) | `/hotels/ahuja-residency-sunder-nagar/` | Built | Production URL is preserved locally. |
| [/hotels/air-by-ahuja-residences/](https://ahujaresidences.com/hotels/air-by-ahuja-residences/) | `/hotels/air-by-ahuja-residences/` | Built | Production URL is preserved locally. |
| [/hotels/ar-suites-klj-square/](https://ahujaresidences.com/hotels/ar-suites-klj-square/) | `/hotels/ar-suites-klj-square/` | Built | Production URL is preserved locally. |
| [/hotels/ar-suites-fontana-bay/](https://ahujaresidences.com/hotels/ar-suites-fontana-bay/) | `/hotels/ar-suites-fontana-bay/` | Built | Production URL is preserved locally. |
| [/hotels/ahuja-residency-cyber-city-1/](https://ahujaresidences.com/hotels/ahuja-residency-cyber-city-1/) | `/hotels/gurugram/` | Redirect | Owner-approved retirement; permanent redirect to remaining Gurugram hotels. |
| [/hotels/ahuja-residency-dlf-phase-2/](https://ahujaresidences.com/hotels/ahuja-residency-dlf-phase-2/) | `/hotels/gurugram/` | Redirect | Owner-approved retirement; permanent redirect to remaining Gurugram hotels. |
| [/service-apartments/the-crest-velachery-chennai/](https://ahujaresidences.com/service-apartments/the-crest-velachery-chennai/) | `/service-apartments/the-crest-velachery-chennai/` | Built | Production URL is preserved locally. |
| [/service-apartments/78gokuldham-ahmedabad/](https://ahujaresidences.com/service-apartments/78gokuldham-ahmedabad/) | `/service-apartments/78gokuldham-ahmedabad/` | Built | Production URL is preserved locally. |
| [/service-apartments/castle-rock-hiranandani-mumbai/](https://ahujaresidences.com/service-apartments/castle-rock-hiranandani-mumbai/) | `/service-apartments/castle-rock-hiranandani-mumbai/` | Built | Production URL is preserved locally. |
| [/service-apartments/dlf-park-place/](https://ahujaresidences.com/service-apartments/dlf-park-place/) | `/service-apartments/dlf-park-place/` | Built | Production URL is preserved locally. |
| [/service-apartments/belgravia-central-park-ii/](https://ahujaresidences.com/service-apartments/belgravia-central-park-ii/) | `/service-apartments/belgravia-central-park-ii/` | Built | Production URL is preserved locally. |
| [/service-apartments/dlf-belaire-sector-54-gurugram/](https://ahujaresidences.com/service-apartments/dlf-belaire-sector-54-gurugram/) | `/service-apartments/dlf-belaire-sector-54-gurugram/` | Built | Production URL is preserved locally. |
| [/service-apartments/emaar-digi-home/](https://ahujaresidences.com/service-apartments/emaar-digi-home/) | `/service-apartments/emaar-digi-home/` | Built | Production URL is preserved locally. |
| [/service-apartments/hines-elevate/](https://ahujaresidences.com/service-apartments/hines-elevate/) | `/service-apartments/hines-elevate/` | Built | Production URL is preserved locally. |
| [/service-apartments/defence-colony-delhi/](https://ahujaresidences.com/service-apartments/defence-colony-delhi/) | `/service-apartments/defence-colony-delhi/` | Built | Production URL is preserved locally. |

### Blog and News details (63)

| Production URL | Local equivalent | Status | Outcome |
| --- | --- | --- | --- |
| [/blogs/ahuja-residences-wins-best-diversified-lifestyle-accommodation-group-at-todays-traveller-awards-2026/](https://ahujaresidences.com/blogs/ahuja-residences-wins-best-diversified-lifestyle-accommodation-group-at-todays-traveller-awards-2026/) | `/blogs/ahuja-residences-wins-best-diversified-lifestyle-accommodation-group-at-todays-traveller-awards-2026/` | Built | Retain the article URL; publish the bilingual News record with the original award photograph. |
| [/blogs/built-for-long-stays-best-serviced-apartments-in-delhi/](https://ahujaresidences.com/blogs/built-for-long-stays-best-serviced-apartments-in-delhi/) | `/blogs/built-for-long-stays-best-serviced-apartments-in-delhi/` | Built | Retained article added by the 2026-08-30 migration. |
| [/blogs/independence-day-staycations-book-the-best-hotels-in-gurgaon/](https://ahujaresidences.com/blogs/independence-day-staycations-book-the-best-hotels-in-gurgaon/) | `/blogs/independence-day-staycations-book-the-best-hotels-in-gurgaon/` | Built | Retained article added by the 2026-08-30 migration. |
| [/blogs/intimate-exclusive-discover-boutique-banquet-halls-in-gurgaon/](https://ahujaresidences.com/blogs/intimate-exclusive-discover-boutique-banquet-halls-in-gurgaon/) | `/blogs/intimate-exclusive-discover-boutique-banquet-halls-in-gurgaon/` | Built | Retained article added by the 2026-08-30 migration. |
| [/blogs/luxury-living-defined-explore-premier-apartment-rentals-ahmedabad/](https://ahujaresidences.com/blogs/luxury-living-defined-explore-premier-apartment-rentals-ahmedabad/) | `/blogs/luxury-living-defined-explore-premier-apartment-rentals-ahmedabad/` | Built | Retained article added by the 2026-08-30 migration. |
| [/blogs/how-to-make-solo-trips-for-women-in-india-safe-and-unforgettable/](https://ahujaresidences.com/blogs/how-to-make-solo-trips-for-women-in-india-safe-and-unforgettable/) | `/blogs/how-to-make-solo-trips-for-women-in-india-safe-and-unforgettable/` | Built | Production URL is preserved locally. |
| [/blogs/why-serviced-apartments-are-perfect-for-family-winter-vacations/](https://ahujaresidences.com/blogs/why-serviced-apartments-are-perfect-for-family-winter-vacations/) | `/blogs/why-serviced-apartments-are-perfect-for-family-winter-vacations/` | Built | Production URL is preserved locally. |
| [/blogs/celebrate-family-bonds-with-ahuja-residences-sunday-meals-with-grandma-grandpa/](https://ahujaresidences.com/blogs/celebrate-family-bonds-with-ahuja-residences-sunday-meals-with-grandma-grandpa/) | `/blogs/celebrate-family-bonds-with-ahuja-residences-sunday-meals-with-grandma-grandpa/` | Built | Production URL is preserved locally. |
| [/blogs/the-timeless-journey-of-taste-exploring-biryani-restaurants-in-delhi/](https://ahujaresidences.com/blogs/the-timeless-journey-of-taste-exploring-biryani-restaurants-in-delhi/) | `/blogs/the-timeless-journey-of-taste-exploring-biryani-restaurants-in-delhi/` | Built | Production URL is preserved locally. |
| [/blogs/launch-of-3-new-properties-across-gurugram/](https://ahujaresidences.com/blogs/launch-of-3-new-properties-across-gurugram/) | `/blogs/launch-of-3-new-properties-across-gurugram/` | Built | Production URL is preserved locally. |
| [/blogs/the-heart-of-festivity-unforgettable-moments-in-banquet-hall-celebrations/](https://ahujaresidences.com/blogs/the-heart-of-festivity-unforgettable-moments-in-banquet-hall-celebrations/) | `/blogs/the-heart-of-festivity-unforgettable-moments-in-banquet-hall-celebrations/` | Built | Production URL is preserved locally. |
| [/blogs/service-apartments-vs-airbnb-finding-the-right-stay-for-you/](https://ahujaresidences.com/blogs/service-apartments-vs-airbnb-finding-the-right-stay-for-you/) | `/blogs/service-apartments-vs-airbnb-finding-the-right-stay-for-you/` | Built | Production URL is preserved locally. |
| [/blogs/why-service-apartments-are-the-best-accommodation-choice-for-corporates/](https://ahujaresidences.com/blogs/why-service-apartments-are-the-best-accommodation-choice-for-corporates/) | `/blogs/why-service-apartments-are-the-best-accommodation-choice-for-corporates/` | Built | Production URL is preserved locally. |
| [/blogs/unwind-over-food-best-restaurants-in-manesar-for-weekend-cravings/](https://ahujaresidences.com/blogs/unwind-over-food-best-restaurants-in-manesar-for-weekend-cravings/) | `/blogs/unwind-over-food-best-restaurants-in-manesar-for-weekend-cravings/` | Built | Production URL is preserved locally. |
| [/blogs/serviced-apartments-a-win-win-for-operators-and-property-owners-in-2025/](https://ahujaresidences.com/blogs/serviced-apartments-a-win-win-for-operators-and-property-owners-in-2025/) | `/blogs/serviced-apartments-a-win-win-for-operators-and-property-owners-in-2025/` | Built | Production URL is preserved locally. |
| [/blogs/eat-sing-play-repeat-your-guide-to-the-best-weekend-getaways-near-delhi/](https://ahujaresidences.com/blogs/eat-sing-play-repeat-your-guide-to-the-best-weekend-getaways-near-delhi/) | `/blogs/eat-sing-play-repeat-your-guide-to-the-best-weekend-getaways-near-delhi/` | Built | Production URL is preserved locally. |
| [/blogs/how-luxury-service-apartments-in-delhi-make-your-winter-stay-comfortable/](https://ahujaresidences.com/blogs/how-luxury-service-apartments-in-delhi-make-your-winter-stay-comfortable/) | `/blogs/how-luxury-service-apartments-in-delhi-make-your-winter-stay-comfortable/` | Built | Production URL is preserved locally. |
| [/blogs/beat-the-heat-hosting-the-perfect-summer-wedding-at-a-banquet-in-delhi/](https://ahujaresidences.com/blogs/beat-the-heat-hosting-the-perfect-summer-wedding-at-a-banquet-in-delhi/) | `/blogs/beat-the-heat-hosting-the-perfect-summer-wedding-at-a-banquet-in-delhi/` | Built | Production URL is preserved locally. |
| [/blogs/workation-meets-relaxation-the-best-staycation-near-delhi-for-2025/](https://ahujaresidences.com/blogs/workation-meets-relaxation-the-best-staycation-near-delhi-for-2025/) | `/blogs/workation-meets-relaxation-the-best-staycation-near-delhi-for-2025/` | Built | Production URL is preserved locally. |
| [/blogs/wedding-reception-venues-in-delhi-what-makes-the-perfect-choice/](https://ahujaresidences.com/blogs/wedding-reception-venues-in-delhi-what-makes-the-perfect-choice/) | `/blogs/wedding-reception-venues-in-delhi-what-makes-the-perfect-choice/` | Built | Production URL is preserved locally. |
| [/blogs/why-classic-service-apartments-are-the-best-choice-for-a-temporary-stay-in-gurgaon/](https://ahujaresidences.com/blogs/why-classic-service-apartments-are-the-best-choice-for-a-temporary-stay-in-gurgaon/) | `/blogs/why-classic-service-apartments-are-the-best-choice-for-a-temporary-stay-in-gurgaon/` | Built | Production URL is preserved locally. |
| [/blogs/5-benefits-of-choosing-serviced-apartment-operators-for-owner-rental-properties/](https://ahujaresidences.com/blogs/5-benefits-of-choosing-serviced-apartment-operators-for-owner-rental-properties/) | `/blogs/5-benefits-of-choosing-serviced-apartment-operators-for-owner-rental-properties/` | Built | Production URL is preserved locally. |
| [/blogs/the-best-restaurants-in-manesar-you-need-to-try/](https://ahujaresidences.com/blogs/the-best-restaurants-in-manesar-you-need-to-try/) | `/blogs/the-best-restaurants-in-manesar-you-need-to-try/` | Built | Production URL is preserved locally. |
| [/blogs/business-excellence-redefined-top-hotel-near-huda-city-center-in-gurgaon/](https://ahujaresidences.com/blogs/business-excellence-redefined-top-hotel-near-huda-city-center-in-gurgaon/) | `/blogs/business-excellence-redefined-top-hotel-near-huda-city-center-in-gurgaon/` | Built | Production URL is preserved locally. |
| [/blogs/tech-enabled-conscious-living-hotel/](https://ahujaresidences.com/blogs/tech-enabled-conscious-living-hotel/) | `/blogs/tech-enabled-conscious-living-hotel/` | Built | Production URL is preserved locally. |
| [/blogs/indias-ahuja-residences-migrates-to-the-cloud-with-hotelogix/](https://ahujaresidences.com/blogs/indias-ahuja-residences-migrates-to-the-cloud-with-hotelogix/) | `/blogs/indias-ahuja-residences-migrates-to-the-cloud-with-hotelogix/` | Built | Production URL is preserved locally. |
| [/blogs/ahuja-residences-ties-up-with-skilling-ngo-to-support-skill-india-initiative/](https://ahujaresidences.com/blogs/ahuja-residences-ties-up-with-skilling-ngo-to-support-skill-india-initiative/) | `/blogs/ahuja-residences-ties-up-with-skilling-ngo-to-support-skill-india-initiative/` | Built | Production URL is preserved locally. |
| [/blogs/ahuja-residences-slow-and-steady-wins-the-race/](https://ahujaresidences.com/blogs/ahuja-residences-slow-and-steady-wins-the-race/) | `/blogs/ahuja-residences-slow-and-steady-wins-the-race/` | Built | Production URL is preserved locally. |
| [/blogs/air-conscious-living-by-ahuja-residences-gurugram-gets-a-4-star-green-building-hotel/](https://ahujaresidences.com/blogs/air-conscious-living-by-ahuja-residences-gurugram-gets-a-4-star-green-building-hotel/) | `/blogs/air-conscious-living-by-ahuja-residences-gurugram-gets-a-4-star-green-building-hotel/` | Built | Production URL is preserved locally. |
| [/blogs/jaideep-ahuja-assumes-chairmanship-of-cii-delhi-pledges-commitment-to-sustainable-growth/](https://ahujaresidences.com/blogs/jaideep-ahuja-assumes-chairmanship-of-cii-delhi-pledges-commitment-to-sustainable-growth/) | `/blogs/jaideep-ahuja-assumes-chairmanship-of-cii-delhi-pledges-commitment-to-sustainable-growth/` | Built | Production URL is preserved locally. |
| [/blogs/to-build-competitiveness-and-support-the-growth-of-industry-skill-development-will-be-the-key-factor/](https://ahujaresidences.com/blogs/to-build-competitiveness-and-support-the-growth-of-industry-skill-development-will-be-the-key-factor/) | `/blogs/to-build-competitiveness-and-support-the-growth-of-industry-skill-development-will-be-the-key-factor/` | Built | Production URL is preserved locally. |
| [/blogs/discover-business-comfort-like-no-other-at-ar-suites-klj-square/](https://ahujaresidences.com/blogs/discover-business-comfort-like-no-other-at-ar-suites-klj-square/) | `/blogs/discover-business-comfort-like-no-other-at-ar-suites-klj-square/` | Built | Production URL is preserved locally. |
| [/blogs/4-reasons-to-incorporate-corporate-hospitality-in-your-workplaces-at-pune/](https://ahujaresidences.com/blogs/4-reasons-to-incorporate-corporate-hospitality-in-your-workplaces-at-pune/) | `/blogs/4-reasons-to-incorporate-corporate-hospitality-in-your-workplaces-at-pune/` | Built | Production URL is preserved locally. |
| [/blogs/everything-you-need-to-know-about-corporate-housing-in-gurgaon/](https://ahujaresidences.com/blogs/everything-you-need-to-know-about-corporate-housing-in-gurgaon/) | `/blogs/everything-you-need-to-know-about-corporate-housing-in-gurgaon/` | Built | Production URL is preserved locally. |
| [/blogs/tips-to-consider-while-going-for-rental-furnished-apartments/](https://ahujaresidences.com/blogs/tips-to-consider-while-going-for-rental-furnished-apartments/) | `/blogs/tips-to-consider-while-going-for-rental-furnished-apartments/` | Built | Production URL is preserved locally. |
| [/blogs/tips-to-consider-while-going-for-rental-furnished-apartments-2/](https://ahujaresidences.com/blogs/tips-to-consider-while-going-for-rental-furnished-apartments-2/) | `/blogs/tips-to-consider-while-going-for-rental-furnished-apartments-2/` | Built | Production URL is preserved locally. |
| [/blogs/conscious-living-the-new-differentiation-for-travellers-in-gurgaon/](https://ahujaresidences.com/blogs/conscious-living-the-new-differentiation-for-travellers-in-gurgaon/) | `/blogs/conscious-living-the-new-differentiation-for-travellers-in-gurgaon/` | Built | Production URL is preserved locally. |
| [/blogs/a-luxurious-romantic-hotel-gateway-curated-guide-for-romance/](https://ahujaresidences.com/blogs/a-luxurious-romantic-hotel-gateway-curated-guide-for-romance/) | `/blogs/a-luxurious-romantic-hotel-gateway-curated-guide-for-romance/` | Built | Production URL is preserved locally. |
| [/blogs/the-rise-of-bleisure-travel-redefining-work-life-balance-in-luxury-leisure-hotels/](https://ahujaresidences.com/blogs/the-rise-of-bleisure-travel-redefining-work-life-balance-in-luxury-leisure-hotels/) | `/blogs/the-rise-of-bleisure-travel-redefining-work-life-balance-in-luxury-leisure-hotels/` | Built | Production URL is preserved locally. |
| [/blogs/experience-modern-hospitality-comfort-and-luxury-with-ahuja-residences/](https://ahujaresidences.com/blogs/experience-modern-hospitality-comfort-and-luxury-with-ahuja-residences/) | `/blogs/experience-modern-hospitality-comfort-and-luxury-with-ahuja-residences/` | Built | Production URL is preserved locally. |
| [/blogs/why-service-apartment-rentals-are-the-best-choice-for-long-term-stays/](https://ahujaresidences.com/blogs/why-service-apartment-rentals-are-the-best-choice-for-long-term-stays/) | `/blogs/why-service-apartment-rentals-are-the-best-choice-for-long-term-stays/` | Built | Production URL is preserved locally. |
| [/blogs/memorable-milestones-creative-event-ideas-for-premium-banquet-halls-in-gurgaon/](https://ahujaresidences.com/blogs/memorable-milestones-creative-event-ideas-for-premium-banquet-halls-in-gurgaon/) | `/blogs/memorable-milestones-creative-event-ideas-for-premium-banquet-halls-in-gurgaon/` | Built | Production URL is preserved locally. |
| [/blogs/the-insiders-guide-finding-the-best-accommodation-near-galleria-market-gurgaon/](https://ahujaresidences.com/blogs/the-insiders-guide-finding-the-best-accommodation-near-galleria-market-gurgaon/) | `/blogs/the-insiders-guide-finding-the-best-accommodation-near-galleria-market-gurgaon/` | Built | Production URL is preserved locally. |
| [/blogs/why-golf-course-road-serviced-apartments-are-the-modern-answer-to-standard-condos-for-rent/](https://ahujaresidences.com/blogs/why-golf-course-road-serviced-apartments-are-the-modern-answer-to-standard-condos-for-rent/) | `/blogs/why-golf-course-road-serviced-apartments-are-the-modern-answer-to-standard-condos-for-rent/` | Built | Production URL is preserved locally. |
| [/blogs/the-2026-wedding-guide-finding-the-most-elegant-marriage-venue-in-gurgaon/](https://ahujaresidences.com/blogs/the-2026-wedding-guide-finding-the-most-elegant-marriage-venue-in-gurgaon/) | `/blogs/the-2026-wedding-guide-finding-the-most-elegant-marriage-venue-in-gurgaon/` | Built | Production URL is preserved locally. |
| [/blogs/earth-day-2026-why-sustainability-hospitality-is-the-core-of-our-luxury-experience/](https://ahujaresidences.com/blogs/earth-day-2026-why-sustainability-hospitality-is-the-core-of-our-luxury-experience/) | `/blogs/earth-day-2026-why-sustainability-hospitality-is-the-core-of-our-luxury-experience/` | Built | Production URL is preserved locally. |
| [/blogs/why-luxury-short-term-rentals-are-outperforming-hotels-in-2026/](https://ahujaresidences.com/blogs/why-luxury-short-term-rentals-are-outperforming-hotels-in-2026/) | `/blogs/why-luxury-short-term-rentals-are-outperforming-hotels-in-2026/` | Built | Production URL is preserved locally. |
| [/blogs/why-boutique-hotels-in-delhi-ncr-redefine-grand-accommodations/](https://ahujaresidences.com/blogs/why-boutique-hotels-in-delhi-ncr-redefine-grand-accommodations/) | `/blogs/why-boutique-hotels-in-delhi-ncr-redefine-grand-accommodations/` | Built | Production URL is preserved locally. |
| [/blogs/business-hotels-in-gurgaon-offering-wellness-workspace-comfort/](https://ahujaresidences.com/blogs/business-hotels-in-gurgaon-offering-wellness-workspace-comfort/) | `/blogs/business-hotels-in-gurgaon-offering-wellness-workspace-comfort/` | Built | Production URL is preserved locally. |
| [/blogs/service-apartments-in-chennai-for-rent-smart-stays-for-modern-professionals-2/](https://ahujaresidences.com/blogs/service-apartments-in-chennai-for-rent-smart-stays-for-modern-professionals-2/) | `/blogs/service-apartments-in-chennai-for-rent-smart-stays-for-modern-professionals-2/` | Built | Production URL is preserved locally. |
| [/blogs/boutique-hotels-privacy-delhi-ncr-designed-for-privacycomfort-security/](https://ahujaresidences.com/blogs/boutique-hotels-privacy-delhi-ncr-designed-for-privacycomfort-security/) | `/blogs/boutique-hotels-privacy-delhi-ncr-designed-for-privacycomfort-security/` | Built | Production URL is preserved locally. |
| [/blogs/luxury-suite-accommodations-gurugram-the-balance-space-safety-service/](https://ahujaresidences.com/blogs/luxury-suite-accommodations-gurugram-the-balance-space-safety-service/) | `/blogs/luxury-suite-accommodations-gurugram-the-balance-space-safety-service/` | Built | Production URL is preserved locally. |
| [/blogs/luxury-serviced-apartments-in-gurgaon-for-work-family-and-every-day-living/](https://ahujaresidences.com/blogs/luxury-serviced-apartments-in-gurgaon-for-work-family-and-every-day-living/) | `/blogs/luxury-serviced-apartments-in-gurgaon-for-work-family-and-every-day-living/` | Built | Production URL is preserved locally. |
| [/blogs/staying-productive-the-best-hotels-in-gurgaon-for-a-summer-business-stay/](https://ahujaresidences.com/blogs/staying-productive-the-best-hotels-in-gurgaon-for-a-summer-business-stay/) | `/blogs/staying-productive-the-best-hotels-in-gurgaon-for-a-summer-business-stay/` | Built | Production URL is preserved locally. |
| [/blogs/indoor-wedding-planning-the-benefits-of-a-managed-conference-hall-in-gurgaon/](https://ahujaresidences.com/blogs/indoor-wedding-planning-the-benefits-of-a-managed-conference-hall-in-gurgaon/) | `/blogs/indoor-wedding-planning-the-benefits-of-a-managed-conference-hall-in-gurgaon/` | Built | Production URL is preserved locally. |
| [/blogs/relocating-for-work-why-serviced-apartments-gurgaon-beat-traditional-hotels/](https://ahujaresidences.com/blogs/relocating-for-work-why-serviced-apartments-gurgaon-beat-traditional-hotels/) | `/blogs/relocating-for-work-why-serviced-apartments-gurgaon-beat-traditional-hotels/` | Built | Production URL is preserved locally. |
| [/blogs/gurgaon-bar-and-restaurant-guide-where-happy-hours-turn-into-great-evenings/](https://ahujaresidences.com/blogs/gurgaon-bar-and-restaurant-guide-where-happy-hours-turn-into-great-evenings/) | `/blogs/gurgaon-bar-and-restaurant-guide-where-happy-hours-turn-into-great-evenings/` | Built | Production URL is preserved locally. |
| [/blogs/staycation-goals-boutique-hotels-in-delhi-ncr-worth-booking/](https://ahujaresidences.com/blogs/staycation-goals-boutique-hotels-in-delhi-ncr-worth-booking/) | `/blogs/staycation-goals-boutique-hotels-in-delhi-ncr-worth-booking/` | Built | Production URL is preserved locally. |
| [/blogs/monsoon-escapes-discover-top-boutique-hotels-delhi/](https://ahujaresidences.com/blogs/monsoon-escapes-discover-top-boutique-hotels-delhi/) | `/blogs/monsoon-escapes-discover-top-boutique-hotels-delhi/` | Built | Production URL is preserved locally. |
| [/blogs/host-your-next-big-event-at-banquet-halls-in-gurgaon/](https://ahujaresidences.com/blogs/host-your-next-big-event-at-banquet-halls-in-gurgaon/) | `/blogs/host-your-next-big-event-at-banquet-halls-in-gurgaon/` | Built | Production URL is preserved locally. |
| [/blogs/sohna-road-apartments-for-business-travelers-space-comfort-and-cost-effective-luxury/](https://ahujaresidences.com/blogs/sohna-road-apartments-for-business-travelers-space-comfort-and-cost-effective-luxury/) | `/blogs/sohna-road-apartments-for-business-travelers-space-comfort-and-cost-effective-luxury/` | Built | Production URL is preserved locally. |
| [/blogs/why-your-next-hotel-stay-should-be-on-the-iconic-golf-course-road-in-gurgaon/](https://ahujaresidences.com/blogs/why-your-next-hotel-stay-should-be-on-the-iconic-golf-course-road-in-gurgaon/) | `/blogs/why-your-next-hotel-stay-should-be-on-the-iconic-golf-course-road-in-gurgaon/` | Built | Production URL is preserved locally. |
| [/blogs/9-reasons-to-rethink-your-search-for-party-venues-in-gurgaon/](https://ahujaresidences.com/blogs/9-reasons-to-rethink-your-search-for-party-venues-in-gurgaon/) | `/blogs/9-reasons-to-rethink-your-search-for-party-venues-in-gurgaon/` | Built | Production URL is preserved locally. |

### Content archives (2)

| Production URL | Local equivalent | Status | Outcome |
| --- | --- | --- | --- |
| [/blogs/blog/](https://ahujaresidences.com/blogs/blog/) | `/blogs/` | Redirect | Permanent compatibility redirect to the canonical Blog archive. |
| [/blogs/news/](https://ahujaresidences.com/blogs/news/) | `/blogs/news/` | Built | Production URL is preserved locally. |

### Web Stories (32)

| Production URL | Local equivalent | Status | Outcome |
| --- | --- | --- | --- |
| [/web-stories/](https://ahujaresidences.com/web-stories/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/5-reasons-why-serviced-apartments-beat-hotels-for-extended-stays/](https://ahujaresidences.com/web-stories/5-reasons-why-serviced-apartments-beat-hotels-for-extended-stays/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/hotels-in-manesar-gurgaon-stay-close-to-business-relax-in-comfort/](https://ahujaresidences.com/web-stories/hotels-in-manesar-gurgaon-stay-close-to-business-relax-in-comfort/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/service-apartments-in-delhi-feels-home/](https://ahujaresidences.com/web-stories/service-apartments-in-delhi-feels-home/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/ahuja-residences-gurgaon-where-comfort-meets-convenience/](https://ahujaresidences.com/web-stories/ahuja-residences-gurgaon-where-comfort-meets-convenience/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/looking-for-a-luxurious-getaway-near-delhi-12/](https://ahujaresidences.com/web-stories/looking-for-a-luxurious-getaway-near-delhi-12/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/ar-suites-jewels-royale-by-ahuja/](https://ahujaresidences.com/web-stories/ar-suites-jewels-royale-by-ahuja/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/hotels-in-kalyani-nagar/](https://ahujaresidences.com/web-stories/hotels-in-kalyani-nagar/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/hotels-near-dlf-cyber-city/](https://ahujaresidences.com/web-stories/hotels-near-dlf-cyber-city/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/service-apartments-in-mumbai-live-the-city-your-way/](https://ahujaresidences.com/web-stories/service-apartments-in-mumbai-live-the-city-your-way/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/a-smarter-way-to-stay-in-dlf-phase-2/](https://ahujaresidences.com/web-stories/a-smarter-way-to-stay-in-dlf-phase-2/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/elegant-banquet-halls-in-gurgaon-for-weddings-corporate-events/](https://ahujaresidences.com/web-stories/elegant-banquet-halls-in-gurgaon-for-weddings-corporate-events/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/best-japanese-restaurant-in-gurugram-at-ahuja-residences-discover-asagao/](https://ahujaresidences.com/web-stories/best-japanese-restaurant-in-gurugram-at-ahuja-residences-discover-asagao/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/service-apartments-in-chennai-for-rent-by-ahuja-residences/](https://ahujaresidences.com/web-stories/service-apartments-in-chennai-for-rent-by-ahuja-residences/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/furnished-rental-apartments-in-ahmedabad-luxury-living-with-ahuja-residences/](https://ahujaresidences.com/web-stories/furnished-rental-apartments-in-ahmedabad-luxury-living-with-ahuja-residences/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/best-hotels-to-stay-in-noida-experience-boutique-comfort-at-ahuja-residency-noida/](https://ahujaresidences.com/web-stories/best-hotels-to-stay-in-noida-experience-boutique-comfort-at-ahuja-residency-noida/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/apartments-near-medanta-hospital-gurgaon-comfortable-stay-with-ahuja-residences/](https://ahujaresidences.com/web-stories/apartments-near-medanta-hospital-gurgaon-comfortable-stay-with-ahuja-residences/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/best-corporate-party-venues-in-gurgaon-ahuja-residences/](https://ahujaresidences.com/web-stories/best-corporate-party-venues-in-gurgaon-ahuja-residences/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/ahuja-residences-recommends-the-best-restaurants-in-manesar/](https://ahujaresidences.com/web-stories/ahuja-residences-recommends-the-best-restaurants-in-manesar/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/boutique-hotels-in-delhi-ncr-for-a-perfect-staycation-ahuja-residences/](https://ahujaresidences.com/web-stories/boutique-hotels-in-delhi-ncr-for-a-perfect-staycation-ahuja-residences/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/service-apartments-in-defence-colony-new-delhi-ahuja-residences/](https://ahujaresidences.com/web-stories/service-apartments-in-defence-colony-new-delhi-ahuja-residences/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/hotels-on-golf-course-extension-road-for-a-comfortable-stay-ahuja-residences/](https://ahujaresidences.com/web-stories/hotels-on-golf-course-extension-road-for-a-comfortable-stay-ahuja-residences/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/serviced-apartments-powai-for-a-comfortable-stay-ahuja-residences/](https://ahujaresidences.com/web-stories/serviced-apartments-powai-for-a-comfortable-stay-ahuja-residences/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/service-apartments-in-chennai-experience-premium-living-with-ahuja-residences/](https://ahujaresidences.com/web-stories/service-apartments-in-chennai-experience-premium-living-with-ahuja-residences/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/hotels-in-sunder-nagar-delhi-for-luxury-comfort-ahuja-residences/](https://ahujaresidences.com/web-stories/hotels-in-sunder-nagar-delhi-for-luxury-comfort-ahuja-residences/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/conference-hall-in-gurgaon-for-meetings-corporate-events/](https://ahujaresidences.com/web-stories/conference-hall-in-gurgaon-for-meetings-corporate-events/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/top-5-hotels-near-me-in-delhi-gurgaon-for-a-comfortable-stay/](https://ahujaresidences.com/web-stories/top-5-hotels-near-me-in-delhi-gurgaon-for-a-comfortable-stay/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/boutique-hotels-in-delhi-ncr/](https://ahujaresidences.com/web-stories/boutique-hotels-in-delhi-ncr/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/hotel-manesar-gurgaon/](https://ahujaresidences.com/web-stories/hotel-manesar-gurgaon/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/koregaon-park-pune-hotels/](https://ahujaresidences.com/web-stories/koregaon-park-pune-hotels/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/hotel-in-delhi-near-airport-for-comfortable-convenient-stays-ahuja-residences/](https://ahujaresidences.com/web-stories/hotel-in-delhi-near-airport-for-comfortable-convenient-stays-ahuja-residences/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |
| [/web-stories/best-service-apartments-in-india-premium-stays-by-ahuja-residences/](https://ahujaresidences.com/web-stories/best-service-apartments-in-india-premium-stays-by-ahuja-residences/) | `$1` | Built | Production Web Story URL is preserved by the English-only Payload template. |

### Legacy testimonial taxonomy URLs (12)

| Production URL | Local equivalent | Status | Outcome |
| --- | --- | --- | --- |
| [/?ktspcategory=ahuja-residences-cyber-city-1](https://ahujaresidences.com/?ktspcategory=ahuja-residences-cyber-city-1) | `/hotels/gurugram/` | Redirect | Owner-approved retirement; permanent redirect to remaining Gurugram hotels. |
| [/?ktspcategory=ahuja-residences-cybercity-2](https://ahujaresidences.com/?ktspcategory=ahuja-residences-cybercity-2) | `/hotels/gurugram/` | Redirect | Owner-approved retirement; permanent redirect to remaining Gurugram hotels. |
| [/?ktspcategory=ahuja-residences-dlf-phase-2](https://ahujaresidences.com/?ktspcategory=ahuja-residences-dlf-phase-2) | `/hotels/gurugram/` | Redirect | Owner-approved retirement; permanent redirect to remaining Gurugram hotels. |
| [/?ktspcategory=ahuja-residences-sunder-nagar](https://ahujaresidences.com/?ktspcategory=ahuja-residences-sunder-nagar) | `/hotels/ahuja-residency-sunder-nagar/` | Redirect | Empty legacy taxonomy result permanently redirects to its published Property. |
| [/?ktspcategory=ahuja-residences-noida](https://ahujaresidences.com/?ktspcategory=ahuja-residences-noida) | `/hotels/ahuja-residency-noida/` | Redirect | Empty legacy taxonomy result permanently redirects to its published Property. |
| [/?ktspcategory=ahuja-residences-parklane](https://ahujaresidences.com/?ktspcategory=ahuja-residences-parklane) | `/hotels/gurugram/` | Redirect | Owner-approved retirement; permanent redirect to remaining Gurugram hotels. |
| [/?ktspcategory=ahuja-residency-city-centre](https://ahujaresidences.com/?ktspcategory=ahuja-residency-city-centre) | `/hotels/ahuja-residency-city-centre/` | Redirect | Empty legacy taxonomy result permanently redirects to its published Property. |
| [/?ktspcategory=ahuja-residency-mayfield-garden](https://ahujaresidences.com/?ktspcategory=ahuja-residency-mayfield-garden) | `/hotels/ahuja-residency-mayfield-garden/` | Redirect | Empty legacy taxonomy result permanently redirects to its published Property. |
| [/?ktspcategory=air-by-ahuja-residences](https://ahujaresidences.com/?ktspcategory=air-by-ahuja-residences) | `/hotels/air-by-ahuja-residences/` | Redirect | Empty legacy taxonomy result permanently redirects to its published Property. |
| [/?ktspcategory=ar-suites-fontana-bay](https://ahujaresidences.com/?ktspcategory=ar-suites-fontana-bay) | `/hotels/ar-suites-fontana-bay/` | Redirect | Empty legacy taxonomy result permanently redirects to its published Property. |
| [/?ktspcategory=ar-suites-jewels-royale](https://ahujaresidences.com/?ktspcategory=ar-suites-jewels-royale) | `/hotels/ar-suites-jewels-royale/` | Redirect | Empty legacy taxonomy result permanently redirects to its published Property. |
| [/?ktspcategory=ar-suites-klj-square-gurugram](https://ahujaresidences.com/?ktspcategory=ar-suites-klj-square-gurugram) | `/hotels/ar-suites-klj-square/` | Redirect | Empty legacy taxonomy result permanently redirects to its published Property. |

## Observed Japanese production routes (158)

TranslatePress routes were absent from the captured Yoast sitemap index. This
section combines the 2026-07-16 public internal-link crawl with the four Blog routes
observed on 2026-08-30. Retained bilingual routes use same-path Japanese canonicals;
incompatible legacy paths have explicit permanent redirects. Production's 32 Japanese Web Story URLs
duplicate the English content and redirect to their matching English canonicals.

| Production URL | Local equivalent | Status | Outcome |
| --- | --- | --- | --- |
| [/ja/blogs/built-for-long-stays-best-serviced-apartments-in-delhi/](https://ahujaresidences.com/ja/blogs/built-for-long-stays-best-serviced-apartments-in-delhi/) | `/ja/blogs/built-for-long-stays-best-serviced-apartments-in-delhi/` | Built | Same-path Japanese canonical uses the reviewed translation; WordPress exposed English-only content at capture. |
| [/ja/blogs/independence-day-staycations-book-the-best-hotels-in-gurgaon/](https://ahujaresidences.com/ja/blogs/independence-day-staycations-book-the-best-hotels-in-gurgaon/) | `/ja/blogs/independence-day-staycations-book-the-best-hotels-in-gurgaon/` | Built | Same-path Japanese canonical uses the reviewed translation; WordPress exposed English-only content at capture. |
| [/ja/blogs/intimate-exclusive-discover-boutique-banquet-halls-in-gurgaon/](https://ahujaresidences.com/ja/blogs/intimate-exclusive-discover-boutique-banquet-halls-in-gurgaon/) | `/ja/blogs/intimate-exclusive-discover-boutique-banquet-halls-in-gurgaon/` | Built | Same-path Japanese canonical uses the reviewed translation; WordPress exposed English-only content at capture. |
| [/ja/blogs/luxury-living-defined-explore-premier-apartment-rentals-ahmedabad/](https://ahujaresidences.com/ja/blogs/luxury-living-defined-explore-premier-apartment-rentals-ahmedabad/) | `/ja/blogs/luxury-living-defined-explore-premier-apartment-rentals-ahmedabad/` | Built | Same-path Japanese canonical uses the reviewed translation; WordPress exposed English-only content at capture. |
| [/ja/](https://ahujaresidences.com/ja/) | `/ja/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/about-us/](https://ahujaresidences.com/ja/about-us/) | `/ja/about-us/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/asagao/](https://ahujaresidences.com/ja/asagao/) | `/ja/asagao/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/banquets-and-lawns/](https://ahujaresidences.com/ja/banquets-and-lawns/) | `/ja/banquets/` | Redirect | Permanent compatibility redirect resolves to the published Japanese canonical. |
| [/ja/banquets/](https://ahujaresidences.com/ja/banquets/) | `/ja/banquets/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/](https://ahujaresidences.com/ja/blogs/) | `/ja/blogs/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/4-reasons-to-incorporate-corporate-hospitality-in-your-workplaces-at-pune/](https://ahujaresidences.com/ja/blogs/4-reasons-to-incorporate-corporate-hospitality-in-your-workplaces-at-pune/) | `/ja/blogs/4-reasons-to-incorporate-corporate-hospitality-in-your-workplaces-at-pune/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/5-benefits-of-choosing-serviced-apartment-operators-for-owner-rental-properties/](https://ahujaresidences.com/ja/blogs/5-benefits-of-choosing-serviced-apartment-operators-for-owner-rental-properties/) | `/ja/blogs/5-benefits-of-choosing-serviced-apartment-operators-for-owner-rental-properties/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/a-luxurious-romantic-hotel-gateway-curated-guide-for-romance/](https://ahujaresidences.com/ja/blogs/a-luxurious-romantic-hotel-gateway-curated-guide-for-romance/) | `/ja/blogs/a-luxurious-romantic-hotel-gateway-curated-guide-for-romance/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/ahuja-residences-slow-and-steady-wins-the-race/](https://ahujaresidences.com/ja/blogs/ahuja-residences-slow-and-steady-wins-the-race/) | `/ja/blogs/ahuja-residences-slow-and-steady-wins-the-race/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/ahuja-residences-ties-up-with-skilling-ngo-to-support-skill-india-initiative/](https://ahujaresidences.com/ja/blogs/ahuja-residences-ties-up-with-skilling-ngo-to-support-skill-india-initiative/) | `/ja/blogs/ahuja-residences-ties-up-with-skilling-ngo-to-support-skill-india-initiative/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/air-conscious-living-by-ahuja-residences-gurugram-gets-a-4-star-green-building-hotel/](https://ahujaresidences.com/ja/blogs/air-conscious-living-by-ahuja-residences-gurugram-gets-a-4-star-green-building-hotel/) | `/ja/blogs/air-conscious-living-by-ahuja-residences-gurugram-gets-a-4-star-green-building-hotel/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/beat-the-heat-hosting-the-perfect-summer-wedding-at-a-banquet-in-delhi/](https://ahujaresidences.com/ja/blogs/beat-the-heat-hosting-the-perfect-summer-wedding-at-a-banquet-in-delhi/) | `/ja/blogs/beat-the-heat-hosting-the-perfect-summer-wedding-at-a-banquet-in-delhi/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/blog/](https://ahujaresidences.com/ja/blogs/blog/) | `/ja/blogs/` | Redirect | Permanent compatibility redirect resolves to the published Japanese canonical. |
| [/ja/blogs/boutique-hotels-privacy-delhi-ncr-designed-for-privacycomfort-security/](https://ahujaresidences.com/ja/blogs/boutique-hotels-privacy-delhi-ncr-designed-for-privacycomfort-security/) | `/ja/blogs/boutique-hotels-privacy-delhi-ncr-designed-for-privacycomfort-security/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/business-excellence-redefined-top-hotel-near-huda-city-center-in-gurgaon/](https://ahujaresidences.com/ja/blogs/business-excellence-redefined-top-hotel-near-huda-city-center-in-gurgaon/) | `/ja/blogs/business-excellence-redefined-top-hotel-near-huda-city-center-in-gurgaon/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/business-hotels-in-gurgaon-offering-wellness-workspace-comfort/](https://ahujaresidences.com/ja/blogs/business-hotels-in-gurgaon-offering-wellness-workspace-comfort/) | `/ja/blogs/business-hotels-in-gurgaon-offering-wellness-workspace-comfort/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/celebrate-family-bonds-with-ahuja-residences-sunday-meals-with-grandma-grandpa/](https://ahujaresidences.com/ja/blogs/celebrate-family-bonds-with-ahuja-residences-sunday-meals-with-grandma-grandpa/) | `/ja/blogs/celebrate-family-bonds-with-ahuja-residences-sunday-meals-with-grandma-grandpa/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/conscious-living-the-new-differentiation-for-travellers-in-gurgaon/](https://ahujaresidences.com/ja/blogs/conscious-living-the-new-differentiation-for-travellers-in-gurgaon/) | `/ja/blogs/conscious-living-the-new-differentiation-for-travellers-in-gurgaon/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/discover-business-comfort-like-no-other-at-ar-suites-klj-square/](https://ahujaresidences.com/ja/blogs/discover-business-comfort-like-no-other-at-ar-suites-klj-square/) | `/ja/blogs/discover-business-comfort-like-no-other-at-ar-suites-klj-square/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/earth-day-2026-why-sustainability-hospitality-is-the-core-of-our-luxury-experience/](https://ahujaresidences.com/ja/blogs/earth-day-2026-why-sustainability-hospitality-is-the-core-of-our-luxury-experience/) | `/ja/blogs/earth-day-2026-why-sustainability-hospitality-is-the-core-of-our-luxury-experience/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/eat-sing-play-repeat-your-guide-to-the-best-weekend-getaways-near-delhi/](https://ahujaresidences.com/ja/blogs/eat-sing-play-repeat-your-guide-to-the-best-weekend-getaways-near-delhi/) | `/ja/blogs/eat-sing-play-repeat-your-guide-to-the-best-weekend-getaways-near-delhi/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/everything-you-need-to-know-about-corporate-housing-in-gurgaon/](https://ahujaresidences.com/ja/blogs/everything-you-need-to-know-about-corporate-housing-in-gurgaon/) | `/ja/blogs/everything-you-need-to-know-about-corporate-housing-in-gurgaon/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/experience-modern-hospitality-comfort-and-luxury-with-ahuja-residences/](https://ahujaresidences.com/ja/blogs/experience-modern-hospitality-comfort-and-luxury-with-ahuja-residences/) | `/ja/blogs/experience-modern-hospitality-comfort-and-luxury-with-ahuja-residences/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/gurgaon-bar-and-restaurant-guide-where-happy-hours-turn-into-great-evenings/](https://ahujaresidences.com/ja/blogs/gurgaon-bar-and-restaurant-guide-where-happy-hours-turn-into-great-evenings/) | `/ja/blogs/gurgaon-bar-and-restaurant-guide-where-happy-hours-turn-into-great-evenings/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/host-your-next-big-event-at-banquet-halls-in-gurgaon/](https://ahujaresidences.com/ja/blogs/host-your-next-big-event-at-banquet-halls-in-gurgaon/) | `/ja/blogs/host-your-next-big-event-at-banquet-halls-in-gurgaon/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/how-luxury-service-apartments-in-delhi-make-your-winter-stay-comfortable/](https://ahujaresidences.com/ja/blogs/how-luxury-service-apartments-in-delhi-make-your-winter-stay-comfortable/) | `/ja/blogs/how-luxury-service-apartments-in-delhi-make-your-winter-stay-comfortable/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/how-to-make-solo-trips-for-women-in-india-safe-and-unforgettable/](https://ahujaresidences.com/ja/blogs/how-to-make-solo-trips-for-women-in-india-safe-and-unforgettable/) | `/ja/blogs/how-to-make-solo-trips-for-women-in-india-safe-and-unforgettable/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/indias-ahuja-residences-migrates-to-the-cloud-with-hotelogix/](https://ahujaresidences.com/ja/blogs/indias-ahuja-residences-migrates-to-the-cloud-with-hotelogix/) | `/ja/blogs/indias-ahuja-residences-migrates-to-the-cloud-with-hotelogix/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/indoor-wedding-planning-the-benefits-of-a-managed-conference-hall-in-gurgaon/](https://ahujaresidences.com/ja/blogs/indoor-wedding-planning-the-benefits-of-a-managed-conference-hall-in-gurgaon/) | `/ja/blogs/indoor-wedding-planning-the-benefits-of-a-managed-conference-hall-in-gurgaon/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/jaideep-ahuja-assumes-chairmanship-of-cii-delhi-pledges-commitment-to-sustainable-growth/](https://ahujaresidences.com/ja/blogs/jaideep-ahuja-assumes-chairmanship-of-cii-delhi-pledges-commitment-to-sustainable-growth/) | `/ja/blogs/jaideep-ahuja-assumes-chairmanship-of-cii-delhi-pledges-commitment-to-sustainable-growth/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/launch-of-3-new-properties-across-gurugram/](https://ahujaresidences.com/ja/blogs/launch-of-3-new-properties-across-gurugram/) | `/ja/blogs/launch-of-3-new-properties-across-gurugram/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/luxury-serviced-apartments-in-gurgaon-for-work-family-and-every-day-living/](https://ahujaresidences.com/ja/blogs/luxury-serviced-apartments-in-gurgaon-for-work-family-and-every-day-living/) | `/ja/blogs/luxury-serviced-apartments-in-gurgaon-for-work-family-and-every-day-living/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/luxury-suite-accommodations-gurugram-the-balance-space-safety-service/](https://ahujaresidences.com/ja/blogs/luxury-suite-accommodations-gurugram-the-balance-space-safety-service/) | `/ja/blogs/luxury-suite-accommodations-gurugram-the-balance-space-safety-service/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/memorable-milestones-creative-event-ideas-for-premium-banquet-halls-in-gurgaon/](https://ahujaresidences.com/ja/blogs/memorable-milestones-creative-event-ideas-for-premium-banquet-halls-in-gurgaon/) | `/ja/blogs/memorable-milestones-creative-event-ideas-for-premium-banquet-halls-in-gurgaon/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/monsoon-escapes-discover-top-boutique-hotels-delhi/](https://ahujaresidences.com/ja/blogs/monsoon-escapes-discover-top-boutique-hotels-delhi/) | `/ja/blogs/monsoon-escapes-discover-top-boutique-hotels-delhi/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/news/](https://ahujaresidences.com/ja/blogs/news/) | `/ja/blogs/news/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/relocating-for-work-why-serviced-apartments-gurgaon-beat-traditional-hotels/](https://ahujaresidences.com/ja/blogs/relocating-for-work-why-serviced-apartments-gurgaon-beat-traditional-hotels/) | `/ja/blogs/relocating-for-work-why-serviced-apartments-gurgaon-beat-traditional-hotels/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/service-apartments-in-chennai-for-rent-smart-stays-for-modern-professionals-2/](https://ahujaresidences.com/ja/blogs/service-apartments-in-chennai-for-rent-smart-stays-for-modern-professionals-2/) | `/ja/blogs/service-apartments-in-chennai-for-rent-smart-stays-for-modern-professionals-2/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/service-apartments-vs-airbnb-finding-the-right-stay-for-you/](https://ahujaresidences.com/ja/blogs/service-apartments-vs-airbnb-finding-the-right-stay-for-you/) | `/ja/blogs/service-apartments-vs-airbnb-finding-the-right-stay-for-you/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/serviced-apartments-a-win-win-for-operators-and-property-owners-in-2025/](https://ahujaresidences.com/ja/blogs/serviced-apartments-a-win-win-for-operators-and-property-owners-in-2025/) | `/ja/blogs/serviced-apartments-a-win-win-for-operators-and-property-owners-in-2025/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/staycation-goals-boutique-hotels-in-delhi-ncr-worth-booking/](https://ahujaresidences.com/ja/blogs/staycation-goals-boutique-hotels-in-delhi-ncr-worth-booking/) | `/ja/blogs/staycation-goals-boutique-hotels-in-delhi-ncr-worth-booking/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/staying-productive-the-best-hotels-in-gurgaon-for-a-summer-business-stay/](https://ahujaresidences.com/ja/blogs/staying-productive-the-best-hotels-in-gurgaon-for-a-summer-business-stay/) | `/ja/blogs/staying-productive-the-best-hotels-in-gurgaon-for-a-summer-business-stay/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/tech-enabled-conscious-living-hotel/](https://ahujaresidences.com/ja/blogs/tech-enabled-conscious-living-hotel/) | `/ja/blogs/tech-enabled-conscious-living-hotel/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/the-2026-wedding-guide-finding-the-most-elegant-marriage-venue-in-gurgaon/](https://ahujaresidences.com/ja/blogs/the-2026-wedding-guide-finding-the-most-elegant-marriage-venue-in-gurgaon/) | `/ja/blogs/the-2026-wedding-guide-finding-the-most-elegant-marriage-venue-in-gurgaon/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/the-best-restaurants-in-manesar-you-need-to-try/](https://ahujaresidences.com/ja/blogs/the-best-restaurants-in-manesar-you-need-to-try/) | `/ja/blogs/the-best-restaurants-in-manesar-you-need-to-try/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/the-heart-of-festivity-unforgettable-moments-in-banquet-hall-celebrations/](https://ahujaresidences.com/ja/blogs/the-heart-of-festivity-unforgettable-moments-in-banquet-hall-celebrations/) | `/ja/blogs/the-heart-of-festivity-unforgettable-moments-in-banquet-hall-celebrations/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/the-insiders-guide-finding-the-best-accommodation-near-galleria-market-gurgaon/](https://ahujaresidences.com/ja/blogs/the-insiders-guide-finding-the-best-accommodation-near-galleria-market-gurgaon/) | `/ja/blogs/the-insiders-guide-finding-the-best-accommodation-near-galleria-market-gurgaon/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/the-rise-of-bleisure-travel-redefining-work-life-balance-in-luxury-leisure-hotels/](https://ahujaresidences.com/ja/blogs/the-rise-of-bleisure-travel-redefining-work-life-balance-in-luxury-leisure-hotels/) | `/ja/blogs/the-rise-of-bleisure-travel-redefining-work-life-balance-in-luxury-leisure-hotels/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/the-timeless-journey-of-taste-exploring-biryani-restaurants-in-delhi/](https://ahujaresidences.com/ja/blogs/the-timeless-journey-of-taste-exploring-biryani-restaurants-in-delhi/) | `/ja/blogs/the-timeless-journey-of-taste-exploring-biryani-restaurants-in-delhi/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/tips-to-consider-while-going-for-rental-furnished-apartments-2/](https://ahujaresidences.com/ja/blogs/tips-to-consider-while-going-for-rental-furnished-apartments-2/) | `/ja/blogs/tips-to-consider-while-going-for-rental-furnished-apartments-2/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/tips-to-consider-while-going-for-rental-furnished-apartments/](https://ahujaresidences.com/ja/blogs/tips-to-consider-while-going-for-rental-furnished-apartments/) | `/ja/blogs/tips-to-consider-while-going-for-rental-furnished-apartments/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/to-build-competitiveness-and-support-the-growth-of-industry-skill-development-will-be-the-key-factor/](https://ahujaresidences.com/ja/blogs/to-build-competitiveness-and-support-the-growth-of-industry-skill-development-will-be-the-key-factor/) | `/ja/blogs/to-build-competitiveness-and-support-the-growth-of-industry-skill-development-will-be-the-key-factor/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/unwind-over-food-best-restaurants-in-manesar-for-weekend-cravings/](https://ahujaresidences.com/ja/blogs/unwind-over-food-best-restaurants-in-manesar-for-weekend-cravings/) | `/ja/blogs/unwind-over-food-best-restaurants-in-manesar-for-weekend-cravings/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/wedding-reception-venues-in-delhi-what-makes-the-perfect-choice/](https://ahujaresidences.com/ja/blogs/wedding-reception-venues-in-delhi-what-makes-the-perfect-choice/) | `/ja/blogs/wedding-reception-venues-in-delhi-what-makes-the-perfect-choice/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/why-boutique-hotels-in-delhi-ncr-redefine-grand-accommodations/](https://ahujaresidences.com/ja/blogs/why-boutique-hotels-in-delhi-ncr-redefine-grand-accommodations/) | `/ja/blogs/why-boutique-hotels-in-delhi-ncr-redefine-grand-accommodations/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/why-classic-service-apartments-are-the-best-choice-for-a-temporary-stay-in-gurgaon/](https://ahujaresidences.com/ja/blogs/why-classic-service-apartments-are-the-best-choice-for-a-temporary-stay-in-gurgaon/) | `/ja/blogs/why-classic-service-apartments-are-the-best-choice-for-a-temporary-stay-in-gurgaon/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/why-golf-course-road-serviced-apartments-are-the-modern-answer-to-standard-condos-for-rent/](https://ahujaresidences.com/ja/blogs/why-golf-course-road-serviced-apartments-are-the-modern-answer-to-standard-condos-for-rent/) | `/ja/blogs/why-golf-course-road-serviced-apartments-are-the-modern-answer-to-standard-condos-for-rent/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/why-luxury-short-term-rentals-are-outperforming-hotels-in-2026/](https://ahujaresidences.com/ja/blogs/why-luxury-short-term-rentals-are-outperforming-hotels-in-2026/) | `/ja/blogs/why-luxury-short-term-rentals-are-outperforming-hotels-in-2026/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/why-service-apartment-rentals-are-the-best-choice-for-long-term-stays/](https://ahujaresidences.com/ja/blogs/why-service-apartment-rentals-are-the-best-choice-for-long-term-stays/) | `/ja/blogs/why-service-apartment-rentals-are-the-best-choice-for-long-term-stays/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/why-service-apartments-are-the-best-accommodation-choice-for-corporates/](https://ahujaresidences.com/ja/blogs/why-service-apartments-are-the-best-accommodation-choice-for-corporates/) | `/ja/blogs/why-service-apartments-are-the-best-accommodation-choice-for-corporates/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/why-serviced-apartments-are-perfect-for-family-winter-vacations/](https://ahujaresidences.com/ja/blogs/why-serviced-apartments-are-perfect-for-family-winter-vacations/) | `/ja/blogs/why-serviced-apartments-are-perfect-for-family-winter-vacations/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/workation-meets-relaxation-the-best-staycation-near-delhi-for-2025/](https://ahujaresidences.com/ja/blogs/workation-meets-relaxation-the-best-staycation-near-delhi-for-2025/) | `/ja/blogs/workation-meets-relaxation-the-best-staycation-near-delhi-for-2025/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/blogs/検索リスト/](https://ahujaresidences.com/ja/blogs/%e6%a4%9c%e7%b4%a2%e3%83%aa%e3%82%b9%e3%83%88/) | `/ja/blogs/search-listing/` | Redirect | Permanent compatibility redirect resolves to the published Japanese canonical. |
| [/ja/cafe-breeze/](https://ahujaresidences.com/ja/cafe-breeze/) | `/ja/cafe-breeze/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/careers/](https://ahujaresidences.com/ja/careers/) | `/ja/careers/` | Redirect | Temporary 307 handoff to the approved [PeopleStrong portal](https://ahujaresidencycareers.peoplestrong.com/home); six legacy job outcomes remain pending below. |
| [/ja/contact-us/](https://ahujaresidences.com/ja/contact-us/) | `/ja/contact-us/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/faqs/](https://ahujaresidences.com/ja/faqs/) | `/ja/faqs/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/food-beverages/](https://ahujaresidences.com/ja/food-beverages/) | `/ja/food-beverages/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/gurugram/](https://ahujaresidences.com/ja/gurugram/) | `/ja/gurugram/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/hospitality-services/](https://ahujaresidences.com/ja/hospitality-services/) | `/ja/hospitality-services/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/managed-housing/](https://ahujaresidences.com/ja/managed-housing/) | `/ja/managed-housing/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/meetings/](https://ahujaresidences.com/ja/meetings/) | `/ja/meetings/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/new-delhi/](https://ahujaresidences.com/ja/new-delhi/) | `/ja/new-delhi/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/our-gallery/](https://ahujaresidences.com/ja/our-gallery/) | `/ja/our-gallery/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/partner-with-us/](https://ahujaresidences.com/ja/partner-with-us/) | `/ja/partner-with-us/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/pune/](https://ahujaresidences.com/ja/pune/) | `/ja/pune/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/restaurants-banquet/](https://ahujaresidences.com/ja/restaurants-banquet/) | `/ja/restaurants-banquet/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/78gokuldham-ahmedabad/](https://ahujaresidences.com/ja/service-apartments/78gokuldham-ahmedabad/) | `/ja/service-apartments/78gokuldham-ahmedabad/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/anand-niketan/](https://ahujaresidences.com/ja/service-apartments/anand-niketan/) | `/ja/service-apartments/anand-niketan/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/belgravia-central-park-ii/](https://ahujaresidences.com/ja/service-apartments/belgravia-central-park-ii/) | `/ja/service-apartments/belgravia-central-park-ii/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/castle-rock-hiranandani-mumbai/](https://ahujaresidences.com/ja/service-apartments/castle-rock-hiranandani-mumbai/) | `/ja/service-apartments/castle-rock-hiranandani-mumbai/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/central-park/](https://ahujaresidences.com/ja/service-apartments/central-park/) | `/ja/service-apartments/central-park/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/defence-colony-delhi/](https://ahujaresidences.com/ja/service-apartments/defence-colony-delhi/) | `/ja/service-apartments/defence-colony-delhi/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/dlf-belaire-sector-54-gurugram/](https://ahujaresidences.com/ja/service-apartments/dlf-belaire-sector-54-gurugram/) | `/ja/service-apartments/dlf-belaire-sector-54-gurugram/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/dlf-crest-sector-54-gurgaon/](https://ahujaresidences.com/ja/service-apartments/dlf-crest-sector-54-gurgaon/) | `/ja/service-apartments/dlf-crest-sector-54-gurgaon/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/dlf-park-place/](https://ahujaresidences.com/ja/service-apartments/dlf-park-place/) | `/ja/service-apartments/dlf-park-place/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/dlf-primus-gurgaon/](https://ahujaresidences.com/ja/service-apartments/dlf-primus-gurgaon/) | `/ja/service-apartments/dlf-primus-gurgaon/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/emaar-digi-home/](https://ahujaresidences.com/ja/service-apartments/emaar-digi-home/) | `/ja/service-apartments/emaar-digi-home/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram/](https://ahujaresidences.com/ja/service-apartments/emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram/) | `/ja/service-apartments/emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/hines-elevate/](https://ahujaresidences.com/ja/service-apartments/hines-elevate/) | `/ja/service-apartments/hines-elevate/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/ireo-grand-arch/](https://ahujaresidences.com/ja/service-apartments/ireo-grand-arch/) | `/ja/service-apartments/ireo-grand-arch/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/kalhar-blues-greens-ahmedabad/](https://ahujaresidences.com/ja/service-apartments/kalhar-blues-greens-ahmedabad/) | `/ja/service-apartments/kalhar-blues-greens-ahmedabad/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/la-lagune-gurugram/](https://ahujaresidences.com/ja/service-apartments/la-lagune-gurugram/) | `/ja/service-apartments/la-lagune-gurugram/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/m3m-golf-estate/](https://ahujaresidences.com/ja/service-apartments/m3m-golf-estate/) | `/ja/service-apartments/m3m-golf-estate/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/mahindra-luminare/](https://ahujaresidences.com/ja/service-apartments/mahindra-luminare/) | `/ja/service-apartments/mahindra-luminare/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/one49-ahmedabad/](https://ahujaresidences.com/ja/service-apartments/one49-ahmedabad/) | `/ja/service-apartments/one49-ahmedabad/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/shanti-niketan/](https://ahujaresidences.com/ja/service-apartments/shanti-niketan/) | `/ja/service-apartments/shanti-niketan/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/suncity-platinum-towers/](https://ahujaresidences.com/ja/service-apartments/suncity-platinum-towers/) | `/ja/service-apartments/suncity-platinum-towers/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/the-crest-velachery-chennai/](https://ahujaresidences.com/ja/service-apartments/the-crest-velachery-chennai/) | `/ja/service-apartments/the-crest-velachery-chennai/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/the-metrozone-by-ozone-group-chennai/](https://ahujaresidences.com/ja/service-apartments/the-metrozone-by-ozone-group-chennai/) | `/ja/service-apartments/the-metrozone-by-ozone-group-chennai/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/the-room-central-park-ii/](https://ahujaresidences.com/ja/service-apartments/the-room-central-park-ii/) | `/ja/service-apartments/the-room-central-park-ii/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/service-apartments/vasant-vihar-delhi/](https://ahujaresidences.com/ja/service-apartments/vasant-vihar-delhi/) | `/ja/service-apartments/vasant-vihar-delhi/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/testimonials/](https://ahujaresidences.com/ja/testimonials/) | `/ja/testimonials/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/thank-you/](https://ahujaresidences.com/ja/thank-you/) | `/ja/thank-you/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/web-stories/](https://ahujaresidences.com/ja/web-stories/) | `/web-stories/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/5-reasons-why-serviced-apartments-beat-hotels-for-extended-stays/](https://ahujaresidences.com/ja/web-stories/5-reasons-why-serviced-apartments-beat-hotels-for-extended-stays/) | `/web-stories/5-reasons-why-serviced-apartments-beat-hotels-for-extended-stays/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/a-smarter-way-to-stay-in-dlf-phase-2/](https://ahujaresidences.com/ja/web-stories/a-smarter-way-to-stay-in-dlf-phase-2/) | `/web-stories/a-smarter-way-to-stay-in-dlf-phase-2/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/ahuja-residences-gurgaon-where-comfort-meets-convenience/](https://ahujaresidences.com/ja/web-stories/ahuja-residences-gurgaon-where-comfort-meets-convenience/) | `/web-stories/ahuja-residences-gurgaon-where-comfort-meets-convenience/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/ahuja-residences-recommends-the-best-restaurants-in-manesar/](https://ahujaresidences.com/ja/web-stories/ahuja-residences-recommends-the-best-restaurants-in-manesar/) | `/web-stories/ahuja-residences-recommends-the-best-restaurants-in-manesar/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/apartments-near-medanta-hospital-gurgaon-comfortable-stay-with-ahuja-residences/](https://ahujaresidences.com/ja/web-stories/apartments-near-medanta-hospital-gurgaon-comfortable-stay-with-ahuja-residences/) | `/web-stories/apartments-near-medanta-hospital-gurgaon-comfortable-stay-with-ahuja-residences/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/ar-suites-jewels-royale-by-ahuja/](https://ahujaresidences.com/ja/web-stories/ar-suites-jewels-royale-by-ahuja/) | `/web-stories/ar-suites-jewels-royale-by-ahuja/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/best-corporate-party-venues-in-gurgaon-ahuja-residences/](https://ahujaresidences.com/ja/web-stories/best-corporate-party-venues-in-gurgaon-ahuja-residences/) | `/web-stories/best-corporate-party-venues-in-gurgaon-ahuja-residences/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/best-hotels-to-stay-in-noida-experience-boutique-comfort-at-ahuja-residency-noida/](https://ahujaresidences.com/ja/web-stories/best-hotels-to-stay-in-noida-experience-boutique-comfort-at-ahuja-residency-noida/) | `/web-stories/best-hotels-to-stay-in-noida-experience-boutique-comfort-at-ahuja-residency-noida/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/best-japanese-restaurant-in-gurugram-at-ahuja-residences-discover-asagao/](https://ahujaresidences.com/ja/web-stories/best-japanese-restaurant-in-gurugram-at-ahuja-residences-discover-asagao/) | `/web-stories/best-japanese-restaurant-in-gurugram-at-ahuja-residences-discover-asagao/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/best-service-apartments-in-india-premium-stays-by-ahuja-residences/](https://ahujaresidences.com/ja/web-stories/best-service-apartments-in-india-premium-stays-by-ahuja-residences/) | `/web-stories/best-service-apartments-in-india-premium-stays-by-ahuja-residences/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/boutique-hotels-in-delhi-ncr-for-a-perfect-staycation-ahuja-residences/](https://ahujaresidences.com/ja/web-stories/boutique-hotels-in-delhi-ncr-for-a-perfect-staycation-ahuja-residences/) | `/web-stories/boutique-hotels-in-delhi-ncr-for-a-perfect-staycation-ahuja-residences/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/boutique-hotels-in-delhi-ncr/](https://ahujaresidences.com/ja/web-stories/boutique-hotels-in-delhi-ncr/) | `/web-stories/boutique-hotels-in-delhi-ncr/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/conference-hall-in-gurgaon-for-meetings-corporate-events/](https://ahujaresidences.com/ja/web-stories/conference-hall-in-gurgaon-for-meetings-corporate-events/) | `/web-stories/conference-hall-in-gurgaon-for-meetings-corporate-events/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/elegant-banquet-halls-in-gurgaon-for-weddings-corporate-events/](https://ahujaresidences.com/ja/web-stories/elegant-banquet-halls-in-gurgaon-for-weddings-corporate-events/) | `/web-stories/elegant-banquet-halls-in-gurgaon-for-weddings-corporate-events/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/furnished-rental-apartments-in-ahmedabad-luxury-living-with-ahuja-residences/](https://ahujaresidences.com/ja/web-stories/furnished-rental-apartments-in-ahmedabad-luxury-living-with-ahuja-residences/) | `/web-stories/furnished-rental-apartments-in-ahmedabad-luxury-living-with-ahuja-residences/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/hotel-in-delhi-near-airport-for-comfortable-convenient-stays-ahuja-residences/](https://ahujaresidences.com/ja/web-stories/hotel-in-delhi-near-airport-for-comfortable-convenient-stays-ahuja-residences/) | `/web-stories/hotel-in-delhi-near-airport-for-comfortable-convenient-stays-ahuja-residences/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/hotel-manesar-gurgaon/](https://ahujaresidences.com/ja/web-stories/hotel-manesar-gurgaon/) | `/web-stories/hotel-manesar-gurgaon/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/hotels-in-kalyani-nagar/](https://ahujaresidences.com/ja/web-stories/hotels-in-kalyani-nagar/) | `/web-stories/hotels-in-kalyani-nagar/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/hotels-in-manesar-gurgaon-stay-close-to-business-relax-in-comfort/](https://ahujaresidences.com/ja/web-stories/hotels-in-manesar-gurgaon-stay-close-to-business-relax-in-comfort/) | `/web-stories/hotels-in-manesar-gurgaon-stay-close-to-business-relax-in-comfort/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/hotels-in-sunder-nagar-delhi-for-luxury-comfort-ahuja-residences/](https://ahujaresidences.com/ja/web-stories/hotels-in-sunder-nagar-delhi-for-luxury-comfort-ahuja-residences/) | `/web-stories/hotels-in-sunder-nagar-delhi-for-luxury-comfort-ahuja-residences/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/hotels-near-dlf-cyber-city/](https://ahujaresidences.com/ja/web-stories/hotels-near-dlf-cyber-city/) | `/web-stories/hotels-near-dlf-cyber-city/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/hotels-on-golf-course-extension-road-for-a-comfortable-stay-ahuja-residences/](https://ahujaresidences.com/ja/web-stories/hotels-on-golf-course-extension-road-for-a-comfortable-stay-ahuja-residences/) | `/web-stories/hotels-on-golf-course-extension-road-for-a-comfortable-stay-ahuja-residences/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/koregaon-park-pune-hotels/](https://ahujaresidences.com/ja/web-stories/koregaon-park-pune-hotels/) | `/web-stories/koregaon-park-pune-hotels/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/looking-for-a-luxurious-getaway-near-delhi-12/](https://ahujaresidences.com/ja/web-stories/looking-for-a-luxurious-getaway-near-delhi-12/) | `/web-stories/looking-for-a-luxurious-getaway-near-delhi-12/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/service-apartments-in-chennai-experience-premium-living-with-ahuja-residences/](https://ahujaresidences.com/ja/web-stories/service-apartments-in-chennai-experience-premium-living-with-ahuja-residences/) | `/web-stories/service-apartments-in-chennai-experience-premium-living-with-ahuja-residences/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/service-apartments-in-chennai-for-rent-by-ahuja-residences/](https://ahujaresidences.com/ja/web-stories/service-apartments-in-chennai-for-rent-by-ahuja-residences/) | `/web-stories/service-apartments-in-chennai-for-rent-by-ahuja-residences/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/service-apartments-in-defence-colony-new-delhi-ahuja-residences/](https://ahujaresidences.com/ja/web-stories/service-apartments-in-defence-colony-new-delhi-ahuja-residences/) | `/web-stories/service-apartments-in-defence-colony-new-delhi-ahuja-residences/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/service-apartments-in-delhi-feels-home/](https://ahujaresidences.com/ja/web-stories/service-apartments-in-delhi-feels-home/) | `/web-stories/service-apartments-in-delhi-feels-home/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/service-apartments-in-mumbai-live-the-city-your-way/](https://ahujaresidences.com/ja/web-stories/service-apartments-in-mumbai-live-the-city-your-way/) | `/web-stories/service-apartments-in-mumbai-live-the-city-your-way/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/serviced-apartments-powai-for-a-comfortable-stay-ahuja-residences/](https://ahujaresidences.com/ja/web-stories/serviced-apartments-powai-for-a-comfortable-stay-ahuja-residences/) | `/web-stories/serviced-apartments-powai-for-a-comfortable-stay-ahuja-residences/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/web-stories/top-5-hotels-near-me-in-delhi-gurgaon-for-a-comfortable-stay/](https://ahujaresidences.com/ja/web-stories/top-5-hotels-near-me-in-delhi-gurgaon-for-a-comfortable-stay/) | `/web-stories/top-5-hotels-near-me-in-delhi-gurgaon-for-a-comfortable-stay/` | Redirect | Japanese production duplicates the English Story and permanently redirects to its canonical. |
| [/ja/whistleblower-policy/](https://ahujaresidences.com/ja/whistleblower-policy/) | `/ja/whistleblower-policy/` | Built | Same-path Japanese canonical is published locally. |
| [/ja/ホテル/ahuja-residences-gcr/](https://ahujaresidences.com/ja/%e3%83%9b%e3%83%86%e3%83%ab/ahuja-residences-gcr/) | `/ja/hotels/ahuja-residences-gcr/` | Redirect | Permanent same-slug compatibility redirect resolves to the published Japanese canonical. |
| [/ja/ホテル/ahuja-residency-city-centre/](https://ahujaresidences.com/ja/%e3%83%9b%e3%83%86%e3%83%ab/ahuja-residency-city-centre/) | `/ja/hotels/ahuja-residency-city-centre/` | Redirect | Permanent same-slug compatibility redirect resolves to the published Japanese canonical. |
| [/ja/ホテル/ahuja-residency-cyber-city-1/](https://ahujaresidences.com/ja/%e3%83%9b%e3%83%86%e3%83%ab/ahuja-residency-cyber-city-1/) | `/ja/hotels/gurugram/` | Redirect | Owner-approved retirement; permanent redirect to remaining Gurugram hotels. |
| [/ja/ホテル/ahuja-residency-cybercity-2/](https://ahujaresidences.com/ja/%e3%83%9b%e3%83%86%e3%83%ab/ahuja-residency-cybercity-2/) | `/ja/hotels/gurugram/` | Redirect | Owner-approved retirement; permanent redirect to remaining Gurugram hotels. |
| [/ja/ホテル/ahuja-residency-dlf-phase-2/](https://ahujaresidences.com/ja/%e3%83%9b%e3%83%86%e3%83%ab/ahuja-residency-dlf-phase-2/) | `/ja/hotels/gurugram/` | Redirect | Owner-approved retirement; permanent redirect to remaining Gurugram hotels. |
| [/ja/ホテル/ahuja-residency-mayfield-garden/](https://ahujaresidences.com/ja/%e3%83%9b%e3%83%86%e3%83%ab/ahuja-residency-mayfield-garden/) | `/ja/hotels/ahuja-residency-mayfield-garden/` | Redirect | Permanent same-slug compatibility redirect resolves to the published Japanese canonical. |
| [/ja/ホテル/ahuja-residency-noida/](https://ahujaresidences.com/ja/%e3%83%9b%e3%83%86%e3%83%ab/ahuja-residency-noida/) | `/ja/hotels/ahuja-residency-noida/` | Redirect | Permanent same-slug compatibility redirect resolves to the published Japanese canonical. |
| [/ja/ホテル/ahuja-residency-parklane/](https://ahujaresidences.com/ja/%e3%83%9b%e3%83%86%e3%83%ab/ahuja-residency-parklane/) | `/ja/hotels/gurugram/` | Redirect | Owner-approved retirement; permanent redirect to remaining Gurugram hotels. |
| [/ja/ホテル/ahuja-residency-sage/](https://ahujaresidences.com/ja/%e3%83%9b%e3%83%86%e3%83%ab/ahuja-residency-sage/) | `/ja/hotels/ahuja-residency-sage/` | Redirect | Permanent same-slug compatibility redirect resolves to the published Japanese canonical. |
| [/ja/ホテル/ahuja-residency-sunder-nagar/](https://ahujaresidences.com/ja/%e3%83%9b%e3%83%86%e3%83%ab/ahuja-residency-sunder-nagar/) | `/ja/hotels/ahuja-residency-sunder-nagar/` | Redirect | Permanent same-slug compatibility redirect resolves to the published Japanese canonical. |
| [/ja/ホテル/air-by-ahuja-residences/](https://ahujaresidences.com/ja/%e3%83%9b%e3%83%86%e3%83%ab/air-by-ahuja-residences/) | `/ja/hotels/air-by-ahuja-residences/` | Redirect | Permanent same-slug compatibility redirect resolves to the published Japanese canonical. |
| [/ja/ホテル/ar-suites-fontana-bay/](https://ahujaresidences.com/ja/%e3%83%9b%e3%83%86%e3%83%ab/ar-suites-fontana-bay/) | `/ja/hotels/ar-suites-fontana-bay/` | Redirect | Permanent same-slug compatibility redirect resolves to the published Japanese canonical. |
| [/ja/ホテル/ar-suites-jewels-royale/](https://ahujaresidences.com/ja/%e3%83%9b%e3%83%86%e3%83%ab/ar-suites-jewels-royale/) | `/ja/hotels/ar-suites-jewels-royale/` | Redirect | Permanent same-slug compatibility redirect resolves to the published Japanese canonical. |
| [/ja/ホテル/ar-suites-klj-square/](https://ahujaresidences.com/ja/%e3%83%9b%e3%83%86%e3%83%ab/ar-suites-klj-square/) | `/ja/hotels/ar-suites-klj-square/` | Redirect | Permanent same-slug compatibility redirect resolves to the published Japanese canonical. |
| [/ja/ホテル/ar-suites-sohna-road/](https://ahujaresidences.com/ja/%e3%83%9b%e3%83%86%e3%83%ab/ar-suites-sohna-road/) | `/ja/hotels/ar-suites-sohna-road/` | Redirect | Permanent same-slug compatibility redirect resolves to the published Japanese canonical. |
| [/ja/ホテル/hays-air-by-ahuja-residences/](https://ahujaresidences.com/ja/%e3%83%9b%e3%83%86%e3%83%ab/hays-air-by-ahuja-residences/) | `/ja/hotels/hays-air-by-ahuja-residences/` | Redirect | Permanent same-slug compatibility redirect resolves to the published Japanese canonical. |

## Local canonical and compatibility routes not represented as sitemap entries

| Source or production equivalent | Local destination | Status | Outcome |
| --- | --- | --- | --- |
| [/hotels/](https://ahujaresidences.com/hotels/) | `/hotels/` | Built | Local canonical hotel archive; production route is live but absent from the current XML sitemap. |
| [/hotels/delhi/](https://ahujaresidences.com/hotels/delhi/) | `/hotels/delhi/` | Built | Structured hotel city archive. |
| [/hotels/gurugram/](https://ahujaresidences.com/hotels/gurugram/) | `/hotels/gurugram/` | Built | Structured hotel city archive. |
| [/hotels/noida/](https://ahujaresidences.com/hotels/noida/) | `/hotels/noida/` | Built | Structured hotel city archive. |
| [/hotels/pune/](https://ahujaresidences.com/hotels/pune/) | `/hotels/pune/` | Built | Structured hotel city archive. |
| [/service-apartments/](https://ahujaresidences.com/service-apartments/) | `/service-apartments/` | Built | Local canonical serviced-apartment archive; production route is live but absent from the current XML sitemap. |
| [/service-apartments/ahmedabad/](https://ahujaresidences.com/service-apartments/ahmedabad/) | `/service-apartments/ahmedabad/` | Built | Structured serviced-apartment city archive. |
| [/service-apartments/chennai/](https://ahujaresidences.com/service-apartments/chennai/) | `/service-apartments/chennai/` | Built | Structured serviced-apartment city archive. |
| [/service-apartments/delhi/](https://ahujaresidences.com/service-apartments/delhi/) | `/service-apartments/delhi/` | Built | Structured serviced-apartment city archive. |
| [/service-apartments/gurugram/](https://ahujaresidences.com/service-apartments/gurugram/) | `/service-apartments/gurugram/` | Built | Structured serviced-apartment city archive. |
| [/service-apartments/mumbai/](https://ahujaresidences.com/service-apartments/mumbai/) | `/service-apartments/mumbai/` | Built | Structured serviced-apartment city archive. |
| [/blogs/page/2/](https://ahujaresidences.com/blogs/page/2/) | `/blogs/page/2/` | Built | Local Blog pagination. |
| [/blogs/page/3/](https://ahujaresidences.com/blogs/page/3/) | `/blogs/page/3/` | Built | Local Blog pagination. |
| [/blogs/page/4/](https://ahujaresidences.com/blogs/page/4/) | `/blogs/page/4/` | Built | Local Blog pagination. |
| [/blogs/page/5/](https://ahujaresidences.com/blogs/page/5/) | `/blogs/page/5/` | Built | Local Blog pagination. |
| [/blogs/page/6/](https://ahujaresidences.com/blogs/page/6/) | `/blogs/page/6/` | Built | Local Blog pagination. |
| [/search](https://ahujaresidences.com/search) | `/blogs/search-listing/` | Redirect | Temporary redirect from the earlier local alias. |
| [/search/](https://ahujaresidences.com/search/) | `/blogs/search-listing/` | Redirect | Temporary redirect from the earlier local alias. |
| [/service-apartments/gurgoan](https://ahujaresidences.com/service-apartments/gurgoan) | `/service-apartments/gurugram/` | Redirect | Permanent compatibility redirect for a legacy misspelling. |
| [/service-apartments/gurgoan/](https://ahujaresidences.com/service-apartments/gurgoan/) | `/service-apartments/gurugram/` | Redirect | Permanent compatibility redirect for a legacy misspelling. |
| [/service-apartment/delhi](https://ahujaresidences.com/service-apartment/delhi) | `/service-apartments/delhi/` | Redirect | Permanent compatibility redirect for the singular legacy path. |
| [/service-apartment/delhi/](https://ahujaresidences.com/service-apartment/delhi/) | `/service-apartments/delhi/` | Redirect | Permanent compatibility redirect for the singular legacy path. |

### Additional local Japanese canonical routes (20)

These complete the local bilingual inventory where no source row above targets the
canonical. Production-equivalent links identify the path, not a new live observation.

| Production equivalent | Local destination | Status | Outcome |
| --- | --- | --- | --- |
| [/ja/blogs/9-reasons-to-rethink-your-search-for-party-venues-in-gurgaon/](https://ahujaresidences.com/ja/blogs/9-reasons-to-rethink-your-search-for-party-venues-in-gurgaon/) | `/ja/blogs/9-reasons-to-rethink-your-search-for-party-venues-in-gurgaon/` | Built | Local same-path Japanese route verified against the manifest; not an additional observed WordPress sitemap entry. |
| [/ja/blogs/page/2/](https://ahujaresidences.com/ja/blogs/page/2/) | `/ja/blogs/page/2/` | Built | Local same-path Japanese route verified against the manifest; not an additional observed WordPress sitemap entry. |
| [/ja/blogs/page/3/](https://ahujaresidences.com/ja/blogs/page/3/) | `/ja/blogs/page/3/` | Built | Local same-path Japanese route verified against the manifest; not an additional observed WordPress sitemap entry. |
| [/ja/blogs/page/4/](https://ahujaresidences.com/ja/blogs/page/4/) | `/ja/blogs/page/4/` | Built | Local same-path Japanese route verified against the manifest; not an additional observed WordPress sitemap entry. |
| [/ja/blogs/page/5/](https://ahujaresidences.com/ja/blogs/page/5/) | `/ja/blogs/page/5/` | Built | Local same-path Japanese route verified against the manifest; not an additional observed WordPress sitemap entry. |
| [/ja/blogs/page/6/](https://ahujaresidences.com/ja/blogs/page/6/) | `/ja/blogs/page/6/` | Built | Local same-path Japanese route verified against the manifest; not an additional observed WordPress sitemap entry. |
| [/ja/blogs/sohna-road-apartments-for-business-travelers-space-comfort-and-cost-effective-luxury/](https://ahujaresidences.com/ja/blogs/sohna-road-apartments-for-business-travelers-space-comfort-and-cost-effective-luxury/) | `/ja/blogs/sohna-road-apartments-for-business-travelers-space-comfort-and-cost-effective-luxury/` | Built | Local same-path Japanese route verified against the manifest; not an additional observed WordPress sitemap entry. |
| [/ja/blogs/why-your-next-hotel-stay-should-be-on-the-iconic-golf-course-road-in-gurgaon/](https://ahujaresidences.com/ja/blogs/why-your-next-hotel-stay-should-be-on-the-iconic-golf-course-road-in-gurgaon/) | `/ja/blogs/why-your-next-hotel-stay-should-be-on-the-iconic-golf-course-road-in-gurgaon/` | Built | Local same-path Japanese route verified against the manifest; not an additional observed WordPress sitemap entry. |
| [/ja/booking-confirmation/](https://ahujaresidences.com/ja/booking-confirmation/) | `/ja/booking-confirmation/` | Built | Local same-path Japanese route verified against the manifest; not an additional observed WordPress sitemap entry. |
| [/ja/hotels/](https://ahujaresidences.com/ja/hotels/) | `/ja/hotels/` | Built | Local same-path Japanese route verified against the manifest; not an additional observed WordPress sitemap entry. |
| [/ja/hotels/delhi/](https://ahujaresidences.com/ja/hotels/delhi/) | `/ja/hotels/delhi/` | Built | Local same-path Japanese route verified against the manifest; not an additional observed WordPress sitemap entry. |
| [/ja/hotels/gurugram/](https://ahujaresidences.com/ja/hotels/gurugram/) | `/ja/hotels/gurugram/` | Built | Local same-path Japanese route verified against the manifest; not an additional observed WordPress sitemap entry. |
| [/ja/hotels/noida/](https://ahujaresidences.com/ja/hotels/noida/) | `/ja/hotels/noida/` | Built | Local same-path Japanese route verified against the manifest; not an additional observed WordPress sitemap entry. |
| [/ja/hotels/pune/](https://ahujaresidences.com/ja/hotels/pune/) | `/ja/hotels/pune/` | Built | Local same-path Japanese route verified against the manifest; not an additional observed WordPress sitemap entry. |
| [/ja/service-apartments/](https://ahujaresidences.com/ja/service-apartments/) | `/ja/service-apartments/` | Built | Local same-path Japanese route verified against the manifest; not an additional observed WordPress sitemap entry. |
| [/ja/service-apartments/ahmedabad/](https://ahujaresidences.com/ja/service-apartments/ahmedabad/) | `/ja/service-apartments/ahmedabad/` | Built | Local same-path Japanese route verified against the manifest; not an additional observed WordPress sitemap entry. |
| [/ja/service-apartments/chennai/](https://ahujaresidences.com/ja/service-apartments/chennai/) | `/ja/service-apartments/chennai/` | Built | Local same-path Japanese route verified against the manifest; not an additional observed WordPress sitemap entry. |
| [/ja/service-apartments/delhi/](https://ahujaresidences.com/ja/service-apartments/delhi/) | `/ja/service-apartments/delhi/` | Built | Local same-path Japanese route verified against the manifest; not an additional observed WordPress sitemap entry. |
| [/ja/service-apartments/gurugram/](https://ahujaresidences.com/ja/service-apartments/gurugram/) | `/ja/service-apartments/gurugram/` | Built | Local same-path Japanese route verified against the manifest; not an additional observed WordPress sitemap entry. |
| [/ja/service-apartments/mumbai/](https://ahujaresidences.com/ja/service-apartments/mumbai/) | `/ja/service-apartments/mumbai/` | Built | Local same-path Japanese route verified against the manifest; not an additional observed WordPress sitemap entry. |

## Required maintenance

- Keep public paths stable unless this inventory records an approved redirect or retirement.
- Add both slash and non-slash redirect sources while `skipTrailingSlashRedirect` remains enabled.
- Never point an unfinished local journey back to WordPress.
- Refresh the sitemap and translated-link evidence immediately before launch.
- Keep transactional utility pages `noindex`; connect them only to validated, authenticated provider or form outcomes.

## Newly discovered legacy URLs — 2026-09-26

The [read-only WordPress audit](research/wordpress-functionality-audit-2026-09-26.md)
found 204 configured redirect rows and six public job links outside the earlier
sitemap inventory. This is a targeted addition, not a fresh sitemap reconciliation.
The audit itself implemented no redirects. The seven page aliases marked
**Redirect** below were added locally on 2026-09-30, including slash/non-slash and
Japanese equivalents; query parameters are preserved. Property and job decisions
remain **Pending**.
Observed WordPress destinations are evidence, not approved migration outcomes.
Reconcile remaining old article/property rules, duplicates, query matching and
wildcards before declaring the legacy-link inventory complete.

| Production source | Observed WordPress destination / behavior | Status | Required outcome |
| --- | --- | --- | --- |
| `/contact/` | `/contact-us/` | Redirect | Local permanent alias. |
| `/picture-gallery/` | `/our-gallery/` | Redirect | Local permanent alias. |
| `/public/hotels` | `/hotels/` | Redirect | Local permanent alias. |
| `/publicc/picture-gallery` | `/our-gallery/` | Redirect | Local permanent alias for the observed misspelling. |
| `/public/managed-housing` | `/managed-housing/` | Redirect | Local permanent alias. |
| `/public/partners-with-us` | Partner page | Redirect | Local permanent redirect to `/partner-with-us/`. |
| `/public/news` | `/blogs/news/` | Redirect | Local permanent alias. |
| `/property/golf-links-guest-house/` | `/hotels/ahuja-residences-gcr/` | Pending | Confirm property identity before carrying forward this target. |
| `/hotels/gcr-gurugram/` | `/hotels/ahuja-residences-gcr/` | Pending | Confirm the retained GCR property target. |
| `/hotels/hays-air-gurugram/` | HAYs property | Pending | Resolve to the verified local HAYs identity. |
| `/hotels/jmd-suburbio-2-gurugram/` | Sohna Road property | Pending | Confirm the retained property identity. |
| `/hotels/ar-suites-klj-square-gurugram` | KLJ Square property | Pending | Resolve to the verified local KLJ identity. |
| `/hotels/ahuja-residences-dlf-phase-2` | `/hotels/gurugram/` | Redirect | Retired-property alias; locale and slash variants redirect to remaining Gurugram hotels. |
| `/hotels/ahuja-residences-cybercity-2` | `/hotels/gurugram/` | Redirect | Retired-property alias; locale and slash variants redirect to remaining Gurugram hotels. |
| `/hotels/ahuja-residences-cyber-city-1/` | `/hotels/gurugram/` | Redirect | Retired-property alias; locale and slash variants redirect to remaining Gurugram hotels. |
| `/hotels/ahuja-residences-sunder-nagar/` | Ahuja Residency property | Pending | Confirm property identity. |
| `/hotels/ahuja-residences-parklane` | `/hotels/gurugram/` | Redirect | Retired-property alias; locale and slash variants redirect to remaining Gurugram hotels. |
| `/service/ahuja-residences-noida/` | Noida hotel | Pending | Confirm target. |
| `/service/ahuja-residences-cyber-city-1/` | `/hotels/gurugram/` | Redirect | Retired-property alias; locale and slash variants redirect to remaining Gurugram hotels. |
| `/service-apartments/central-park-1` | Central Park apartment | Pending | Confirm target. |
| `/service-apartments/dlf-belaire-sector-54-gurgaon` | Gurugram apartment route | Pending | Confirm target property identity. |
| `/privacy-policy/` | Whistleblower page | Pending | Resolve privacy-notice content explicitly; do not copy the unrelated target. |
| `/jobs/sales-manager-hotels-vertical/` | Native job/application page | Pending | Approve corresponding replacement job or retirement outcome. |
| `/blogs/jobs/sales-manager-banquet-mice-events/` | Job link from live Careers | Pending | Approve corresponding replacement job or retirement outcome. |
| `/blogs/jobs/head-of-sales-korean-desk/` | Job link from live Careers | Pending | Approve corresponding replacement job or retirement outcome. |
| `/blogs/jobs/sales-manager-service-apartment/` | Job link from live Careers | Pending | Approve corresponding replacement job or retirement outcome. |
| `/blogs/jobs/japanese-restaurant-manager/` | Job link from live Careers | Pending | Approve corresponding replacement job or retirement outcome. |
| `/blogs/jobs/front-office-manager/` | Job link from live Careers | Pending | Approve corresponding replacement job or retirement outcome. |

The existing `/banquets-and-lawns/` redirect remains implemented. Its distinct
campaign form and downstream processing still need a preserve/replace/retire
decision under the enquiry activation checklist; route compatibility is not proof
of equivalent lead handling.

## Story and Team

Team has standalone `/our-team/` and `/ja/our-team/` pages backed by the CMS.
The header’s Team link points to the separate page; About retains its existing
`#overview` and `#our_team` anchors and CMS-backed profiles for compatibility.
Explicit `design=current` on Team redirects to the matching legacy About Team
anchor. The new-design About fragment forwarding remains compatible with shared
review links. Team remains noindex and excluded from the sitemap until indexing
approval. Other public pages retain their existing design selection.

## Long Stays retirement (2026-10-07)

At Akshay's request, the new-design Long Stays page and its guest-facing entry
points have been removed in English and Japanese. `/long-stays/` and
`/ja/long-stays/` permanently redirect to the corresponding `/service-apartments/`
route. Exact `design=new` and `design=current` selections survive the redirect;
unknown or repeated design parameters are dropped. The retired route is excluded
from the sitemap and no longer reads CMS content.

Header/footer entries, the Home monthly-rate promotion and the Help card are
removed. The Home Serviced Apartments tile opens the actual Serviced Apartments
listing; the shared mobile contact action opens `/contact-us/`. Managed Housing
retains its separate company-housing page and active enquiry journey.

Saved CMS content and schema remain for data compatibility, with retired labels
and no public preview. The local editorial importer no longer creates or publishes
Long Stays. No shared CMS records or media were deleted for this retirement.

## Gurugram property retirement (2026-11-03)

Akshay approved removal of Cybercity-2, DLF Phase-2, Cybercity-1 and Parklane
(feedback points 19–22). Their canonical URLs and known property aliases
permanently redirect to `/hotels/gurugram/`, localized to Japanese where applicable.
Query parameters survive the redirect. Legacy testimonial categories point
directly to the same active listing.

The four property identities are excluded from the public route manifest,
listings, search, related cards and sitemap. Retain their CMS records and media;
the four Property records and the linked `parklane-meeting-hall` and
`cyber-city-2-conference-hall` Venue records must remain unpublished. Unpublish
the venues before their parent properties so populated Venue relationships
cannot break the event pages. Reintroducing a property requires an explicit
public-route outcome as well as CMS publication.
