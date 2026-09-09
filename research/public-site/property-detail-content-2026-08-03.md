# Public property-detail content audit

Historical source evidence with subsequent migration notes. All Property snapshots
and their import bridge were removed by 2026-08-29. Source defects below require a
current CMS/owner disposition; old observations are not proof they still appear.
[ROADMAP.md](../../ROADMAP.md) owns remaining content and launch approvals.

Captured: 2026-08-03

This note records the public, read-only evidence used for the first local property-detail
UI. It does not establish that production copy, dimensions, amenities, media, or SEO
claims are approved or factually correct.

## Boundary and coverage

- All 41 published property URLs were read through public GET requests: 16 hotels and
  25 serviced apartments.
- No WordPress admin action, booking, enquiry, form submission, or server write was
  performed.
- A read-only public-page recheck on 2026-08-04 found structured editorial content
  on 40 pages: 347 ordered heading, paragraph, and list blocks. DLF Phase 2 exposes
  no `More details about property` container, so its visible summary remains the
  local fallback. The earlier paragraph-only capture dropped lists and nested
  headings and has been replaced.
- The temporary reconstruction snapshot is
  `src/app/(frontend)/_data/property-content.generated.json`.
- The snapshot retains source URLs as provenance, but the local UI does not link back
  to unfinished production WordPress routes.
- The local detail UI reproduces the hotel and serviced-apartment enquiry field sets,
  but keeps every field and submission disabled. No guest data is sent or saved while
  the operational owner, routing, privacy, retention, spam, analytics, and failure-state
  contracts remain undefined. Hotel booking is also deliberately unconnected until a
  certified provider integration is approved.

## Reusable shape

All 41 live pages were also checked for their outer visual and action structure. They
use one `ap_product` detail template with two action variants:

- 16 hotels: image-only hero, H1 below the hero, desktop content column plus sticky
  `Book Now`/`Enquiry` sidebar, and a single mobile column with the action card after
  the content. Every hotel has both a provider booking form and a separate enquiry
  form.
- 25 serviced apartments: the same hero/title/content/sidebar template, but the
  action card contains only `Enquiry` and no booking form.

The complete row-level variant and section inventory is in
`property-template-matrix-2026-08-03.csv`. One optional-section content model covers
the portfolio:

```text
property
├── identity and SEO
├── production-visible hero media
├── amenity groups
├── room types and room galleries (hotels)
├── editorial sections
├── floor plans (selected serviced apartments)
├── surroundings and optional map
├── optional FAQs
└── optional testimonials
```

If local section navigation is retained as an intentional improvement, it must be
generated only from populated content. The current WordPress template advertises
anchors whose destination is absent on many pages.

Production uses the `ap-slideshow` image set when that component exists and otherwise
shows only the property's featured image. The earlier snapshot mislabeled other
attachment relationships as hero media. The local runtime snapshot now retains only
the media visibly rendered in that production hero position: 125 image relationships
across the 41 properties.

## Important review-state defects

The snapshot preserves production wording so discrepancies remain visible for an
editorial review. Known defects include:

- 78@Gokuldham contains a DLF Park Place heading.
- Anand Niketan Production opens with copy about Golf Links. The Preview
  reconstruction removes that block and uses the page's own Local Culture paragraph
  as its structured-data-only summary rather than inventing property copy.
- Shanti Niketan SEO names Vasant Vihar.
- DLF Primus Production has a copied DLF Park Place heading and contradicts itself
  about a gym. The Preview reconstruction corrects both using the property-operated
  Primus association evidence recorded below.
- Emaar Digi Home Production has a DLF Park Place heading. The Preview
  reconstruction corrects the heading, reconstructs the eighteen-image live hero
  and omits twelve demonstrably cross-property hotel Testimonials.
- Castle Rock Hiranandani references Jaipur Airport.
- Emaar MGF The Villas Production says it is in Delhi despite its Gurugram
  location. The Preview reconstruction uses the project owner's current `The Vilas`
  identity and Sector 25 Gurugram location while preserving the indexed route slug:
  <https://mgfgroup.in/the-villas-gurugram.html>.
- Hotel room dimensions and room-type descriptions conflict on Mayfield Garden,
  Parklane, AIR, and Fontana Bay.
- Cyber City 1 labels its only captured room type as Superior while its FAQs and
  editorial copy advertise Deluxe rooms; its amenity list repeats power backup, and
  several captured surrounding-location names concatenate transport types with place
  names. Confirm the approved room name, dimensions, amenities, and nearby-place data
  before release.
- GCR, AR Suites Sohna Road, and HAYs AIR reuse the SAGE hero-image family even
  though their archive cards show property-specific images. GCR's captured SEO
  description also calls the hotel apartments, its amenity list repeats power backup,
  and its hero alt text is made from file names. The captured 2 km distance, 21-room
  count, and 50-person event capacity still require owner-approved source verification.
- AR Suites Sohna Road has no captured metadata description, so the paired local
  description is derived only from its visible source copy. Its captured amenity list
  duplicates power backup and substantially overlaps the CCTV and security entries.
  Verify those labels together with the 33-suite count, the in-house Café Breeze
  claim, five-minute mall access, and named expressway and commercial-hub access.
- HAYs AIR also has no captured metadata description and reuses the same unrelated
  hero-image set and overlapping power, CCTV, and security amenity labels. Verify its
  wellness and sustainability positioning, the 38-room breakdown, 100-person banquet
  capacity, meeting facilities, gym, sauna, and indoor and outdoor pool claims.
- Central Park's captured SEO metadata describes a Sohna Road property, while its
  visible body identifies Central Park 1 in Sector 42 on Golf Course Road. Confirm the
  canonical property identity and location before correcting either language. Its
  amenity groups also repeat power backup; verify the 2–5 BHK and 1,500–5,000 sq. ft.
  range, floor-plan labels, nearby institutions, sports and social facilities, and
  rainwater-harvesting claim.
- Anand Niketan's captured summary and opening detail paragraph describe Golf Links,
  the Delhi Golf Course, and the Lutyens bungalow zone rather than Anand Niketan; the
  same paragraph also says "Gold Course." Preview intentionally removes that visible
  block in both locales and reuses the already-published Local Culture paragraph as
  the non-visible structured summary. Confirm the 3,000-acre, 1,000-bungalow, and
  70-private-residence claims, 250–2000 sq. yd. plot range, demographic assertions,
  amenity and sustainability claims, all four surrounding-place distances, and the
  applicability of the sixteen-photo gallery shared with La Lagune before Production.
- Mahindra Luminare's captured SEO targets apartments near Medanta Hospital, while
  its visible body identifies Sector 59 and Golf Course Extension Road. Confirm the
  intended search positioning and actual distance before correcting either language.
  Its amenity groups repeat power backup; verify the 3–4 BHK and 2,900–6,000 sq. ft.
  ranges, Aravalli views, private elevator lobbies, spa, sports, rainwater harvesting,
  and all seven surrounding-place distances.
- Shanti Niketan's captured SEO names Vasant Vihar while the page title and body name
  Shanti Niketan. Confirm the canonical property identity before correcting either
  language. Verify the government-development and resident-profile assertions, the
  250–2000 sq. yd. plot range, the security and sustainability amenities, and all four
  surrounding-place distances.
- Defence Colony's production Japanese seed omitted the captured 1,200-plot and Block
  E details, so the local Japanese pair restores the complete English structure. An
  owner still needs to verify the five-block layout, 217, 325, and 1,000 sq. yd. plot
  claims, the assertion that few independent houses remain, the full amenity list,
  and all five surrounding-place distances.
- Kalhaar Blues & Greens encoded four surroundings categories as place rows with
  empty distances. Preview now uses the developer's official `Kalhaar` identity,
  models the rows as four named groups, removes the false "within 7 km" qualifier
  from the school heading, and retains the listed 18.6, 35, and 26 km distances for
  explicit later verification. Its six Production hero originals use ordered
  relationship crop points `50/50, 50/50, 0/50, 0/50, 0/50, 0/50`, so shared Media
  metadata remains immutable. The public `maps.app.goo.gl` destination is preserved
  as a validated external map link rather than treated as an iframe. Before
  Production, verify rights and credits plus the nearly 500-acre and 15-minute
  claims, golf-course views, pool, gym, sports lounge, café, Japanese TV, service
  commitments, and every nearby-place description and distance.
- The 2026-08-17 production recapture of 78@Gokuldham supplied seven surroundings
  descriptions that were blank in the earlier local snapshot. The English and Japanese
  pages agree on their 3–7 km distances. Verify those values along with the 7-acre,
  29,400 sq. m, 192-home, 3 BHK, 4 BHK, finish, amenity, security, and service claims.
  Its final detail heading incorrectly names DLF Park Place in Gurgaon; the bilingual
  pair preserves that source defect until the content owner supplies the intended text.
- Vasant Vihar describes neighborhood demographics, culture, housing, and diplomatic
  character rather than the offered apartment itself. Verify those broad claims, the
  250–2000 sq. yd. plot range, all four nearby-place distances, and why the service-
  apartment page labels its first feature group "Hotel Amenities." The production
  Japanese page changed square yards to square metres; the local pair retains the
  English source unit instead of carrying that mistranslation forward.
- DLF Crest had no source metadata description, so the paired overlay now supplies a
  factual description derived only from the visible page. All 13 floor-plan names and
  area descriptions are truncated in production and remain visibly incomplete here;
  obtain full labels before launch. Verify the 3500 and 4500 sq. ft. unit claims, every
  amenity, golf-club view, Dwarka Expressway and rapid-metro access statements, and all
  seven nearby-place distances.
- ONE49 encoded four surroundings categories as blank-distance place rows; the local
  snapshot now models them as four named groups without changing their wording or
  entries. Verify the 1.12-acre, 104-home, 3 BHK, 4 BHK, 19-floor, finish, amenity,
  service, and nearby-place claims, plus why this service-apartment page labels an
  intercom-only group "Hotel Amenities." Production exposes a Google Maps handoff,
  while the reconstructed snapshot has no valid embeddable map URL; keep that visible
  as unfinished parity work rather than using the production page as a fallback.
- The Room at Central Park II makes promotional claims about being an early category-
  changing complex in India's largest financial and industrial district. Verify those
  claims, the 291-apartment and 5-star descriptions, all amenity and 24/7 service
  statements, and the five nearby-place distance/time values. Its production Japanese
  page leaves several surroundings names and part of one paragraph in English; the
  reviewed local Japanese pair translates those values rather than preserving residue.
- Hines Elevate alternates between Sector 59 in its main description and Sector 58 in
  its appended address. Verify the correct sector and whether the future-tense 556-unit
  development copy is still current, together with the 2,100–3,400 sq. ft. range,
  developer partnership, designer attribution, complete amenity list, and all six
  nearby travel times. The production Japanese page leaves most nearby names and times
  in English; the local pair translates them without altering the stated values.
- Emaar MGF The Villas has three visible Production surroundings categories that the
  earlier snapshot flattened. Preview preserves Connectivity, Infrastructure and
  Neighborhood as separate groups but deliberately omits the final incomplete `DLF
  City Phase` row rather than guessing its destination. The bounded reconstruction
  removes the unsupported 35-unit, 3,500–5,978 sq. ft. and 2/3 BHK statements and uses
  the project owner's current `The Vilas`, Sector 25 Gurugram description of villas,
  apartment towers, Mediterranean/Andalusian architecture, clubhouse, pool, gym,
  parking, security and recreation. Before Production, verify all 29 visible Amenity
  relationships, the ten retained distance/time claims, durable rights and credit for
  twelve photos and 27 icon files, and the offered-stay/enquiry contract. Production
  Japanese changed BHK to LDK; Preview no longer exposes that unsupported inventory.
- The Crest Velachery metadata says "Book" although the local booking and enquiry
  integrations remain intentionally inactive. Resolve that claim before enabling the
  route publicly. Also verify its ready-to-move status, 3 BHK and 17-acre claims, full
  amenity list, six nearby distances, infrastructure and employer descriptions, and
  investment-potential language. Production Japanese changed 3 BHK to 3 LDK; the
  reviewed pair retains the English source accommodation type.
- DLF Primus Production opens its detail content with the incorrect heading "About
  DLF Park Place Gurgaon" and lists a fitness centre while later saying there is no
  gym. Preview corrects the heading to DLF The Primus and removes only the terminal
  gym denial: the Primus Resident Condominium Association lists a clubhouse Gymnasium
  and a dedicated `GYM` intercom extension 4018
  (`https://www.primuscondo.in/RWA.aspx`,
  `https://www.primuscondo.in/ImportantNo.aspx`). Production launch still requires
  verification of the current ready-to-move status, 3 BHK and 4 BHK inventory,
  9-tower, 32-floor, 626-unit, 12.53-acre, parking and transit statements, and all
  four nearby distances.
- La-Lagune's production metadata says "La-Lagune Gurugram, Guru" while the visible
  page consistently identifies Gurugram; verify and correct the malformed SEO location
  with an approved source. Also verify its 4–5-bedroom and 3,160–4,160 sq. ft. claims,
  architect and landscape-designer attributions, service-room and elevator details,
  complete amenity list, and all eight nearby distances. The source hero alt was the
  filename-like "Copy of DSC00520"; the bilingual overlay supplies a descriptive alt
  without changing the shared media relationship.
- Castle Rock's first detail heading incorrectly prefixes the Mumbai property with
  "DLF," and its amenity paragraph says Jaipur International Airport is nearby despite
  placing the property in Powai. Its timeline also says it launched on March 1, 2017
  and commenced on December 1, 2022 without clarifying what either milestone means.
  Verify these defects together with the 1–4 BHK and 2 BHK claims, 3-acre and four-
  tower descriptions, future Powai Lake metro claim, full amenity list, and all nine
  surroundings descriptions. The source hero alt was only "banner"; the bilingual
  overlay replaces it with a descriptive media alternative.
- The Metrozone says it is currently under construction while also saying both its
  commencement and occupancy certificates were granted; confirm its actual status.
  Verify the 1–5 BHK, 29-tower, 40-acre, regulatory-certification, finishes, amenity,
  address, and three numeric distance claims. Production supplies no distance for
  "KV Next to Metrozone," so the local snapshot now says "Distance not provided" in
  English and Japanese instead of treating a blank as valid content. Its source hero
  alt was the generic "Banner" and is replaced by a descriptive bilingual alternative.
- Ireo Grand Arch makes an absolute lifetime seepage-free claim for its shear-wall
  construction and names L&T as contractor; obtain approved technical substantiation.
  Verify the 700-plus-acre township, 60-metre road, Sector 58, 2–4 BHK, 1,375–2,896
  sq. ft., tower-count and height, amenity, and all seven nearby-distance claims. Also
  confirm whether "Hyatt Residency Hotel" is the intended nearby property name. The
  source hero alt misspells the project as "Ireo Grand Arc"; the bilingual overlay
  uses a descriptive alternative without changing the shared image.
- M3M Golf Estate uses both "Golf Estate" and "Golfestate" and makes broad luxury,
  eco-friendly-design, connectivity, and hospitality claims. Verify the 56-acre
  figure, complete amenity list, climate-control statement, and all seven nearby
  travel times. The source hero alt was the filename-like "desktop-banner"; the
  bilingual overlay replaces it with a descriptive alternative. The official M3M
  token is narrowly allowed in Japanese content rather than broadening residue rules.
- Suncity Platinum Towers' metadata targets serviced apartments near Medanta Medicity
  while the body places the property on MG Road and describes a residential project;
  confirm the intended search promise. Its surroundings heading calls every listed
  journey walking distance from Iffco Chowk, including a 15-minute airport journey.
  Verify those seven travel times, the 5.57-acre, 6-tower, 21/23-floor, 258-unit,
  3–4 BHK, 2,685–4,175 sq. ft., 22,000 sq. ft. clubhouse, ready-to-move, 100% backup
  and parking, mobile-application, amenity, and safety claims. The source hero alt was
  only "Platinum Tower"; the bilingual overlay provides a descriptive alternative.
- Emaar Digi Home's Production metadata tells guests to book at the best rates while
  local booking and enquiry integrations remain intentionally inactive, and its
  detail content incorrectly heads one section "DLF Park Place." Preview removes the
  booking/rate promise, corrects the heading, reconstructs all eighteen ordered hero
  scenes with paired descriptions and normalizes listing/SEO to the original asset.
  Its 12 Testimonials are duplicated across unrelated Properties, have no Emaar
  review destination, and describe hotels, rooms, chefs, DLF Square and Cyber Hub;
  Preview omits them rather than manufacturing Emaar attribution. Verify the 2–3
  BHK, Sector 62, 80% open-space, Aravalli-view, sustainability, amenity,
  climate-control, address, all five travel-time claims and image rights before
  Production.
- Belgravia alternates among "Belgravia Central Park II," "Central Park Resort
  Belgravia," and "Central Park Resort Belgravia Residences"; confirm the approved
  public property name. Verify its ready-to-move, 3 BHK, Sector 48, 16-tower,
  17-floor, 840-unit, 50-acre, climate-control, Golf Course Road, amenity, and all 12
  nearby-distance claims. The numeric filename used as its hero alt is replaced by a
  descriptive bilingual alternative without changing the image relationship.
- DLF Park Place exposes seven floor-plan descriptions truncated after their area
  number. Pixel review shows that six are valid Park Heights or Park Towers
  components of DLF Park Place, but the files carry ABC Realty branding without
  licensed clean masters; the seventh is an unrelated The Belaire plan carrying
  CommonFloor branding. Obtain clean masters for the six and approve replacement or
  removal of the seventh before migration. Verify the 3–4 BHK, servant-room, Sector
  54, DLF City Phase V, privacy, climate-control, complete amenity, FAQ, and all nine
  nearby-distance claims. Its 12 testimonials are the same generic, hotel-oriented
  set attached to Emaar Digi Home and mention rooms, chefs, DLF Square, and Cyber Hub
  without clearly identifying Park Place; verify every attribution. The source hero
  alt "Copy of 45" is replaced by a descriptive bilingual alternative.
- Ahuja Residency Sunder Nagar lists four room sizes, 28 amenity rows with repeated
  power and hot-water concepts, 23 nearby distances, four broad Delhi-NCR FAQs, and
  five testimonials; verify each value and attribution. In particular, confirm why
  every room type is described for one adult while listing both single and double
  beds, and verify the sustainability claim for solar water heaters. The four numeric
  hero alts are replaced after direct image review with descriptions of the garden,
  terrace dining area, guest room, and reception.
- Ahuja Residency SAGE lists an air-quality index without a value and calls itself a
  green building without supporting detail; define and substantiate both claims.
  Verify its three one-adult room sizes despite the single-and-double-bed labels, all
  33 repeated amenity rows, nine detail statements, and 12 nearby distances. Its 13
  camera-filename hero alts are replaced with descriptions after direct image review.
- Ahuja Residency City Centre has no production metadata description, so the local
  bilingual overlay supplies a factual-neutral summary for completeness. Its body
  says MG Road Metro Station is 400 metres away, while the surroundings list assigns
  the same 400-metre distance to HUDA City Centre Metro; confirm the correct station
  before launch. Verify all 34 amenity rows, 11 nearby distances, and four testimonial
  attributions. The four numeric hero alts are replaced with descriptions of the
  guest rooms, lobby, and entrance after direct image review.
- Ahuja Residency Cybercity 2 tells guests to book in its metadata even though the
  local booking integration remains intentionally inactive, and its five FAQs make
  unverified best-hotel, premium-suite, city-view, family, and long-stay claims.
  Verify those statements, the 29 repeated amenity rows, one-adult room description
  paired with both single and double beds, all 16 nearby distances, and testimonial
  attributions. The fourth testimonial quote is only the reviewer's own name. Four
  numeric hero alts are replaced with lobby, restaurant, reception, and guest-room
  descriptions after direct image review.
- Ahuja Residency DLF Phase 2 describes itself as comparable to 3-star and 4-star
  hotels without citing a classification, and its FAQs promise CCTV surveillance and
  serviced apartments although the visible amenity list omits CCTV and the route is
  presented as a hotel. One FAQ names only Deluxe Rooms while the page also lists an
  Executive Suite. Verify those conflicts, both one-adult room descriptions paired
  with single and double beds, all 25 repeated amenity rows, 12 nearby distances, and
  six review attributions. Four numeric hero alts are replaced with guest-room,
  reception, exterior, and lounge descriptions after direct image review.
- Ahuja Residency Mayfield Garden's metadata describes premium serviced apartments
  on Golf Course Extension Road while the visible page presents a Mayfield Garden
  hotel. Its detail copy advertises Premium and Studio rooms, then says only Superior
  rooms have balconies, while the structured room list contains only one Superior
  Room. Verify the intended property, inventory, one-adult description paired with
  single and double beds, 31 repeated amenity rows, 14 nearby distances, and four
  review attributions. Four numeric hero alts are replaced with atrium, guest-room,
  bathroom, and restaurant descriptions after direct image review.
- Ahuja Residency Parklane has no production metadata description, so the local pair
  adds a factual-neutral one. Its body says there are 18 Deluxe and Studio rooms,
  while the structured inventory lists Deluxe and Suite rooms. Confirm that inventory,
  Strawn Park's name, private-balcony and sustainability claims, the restaurant name
  "Pavillion," both one-adult room descriptions paired with single and double beds,
  31 repeated amenities, and 17 nearby distances. The Restaurants & Cafés group lists
  Anil Tailors, and the Public Transport group includes two airports. Two hero media
  records display the same guest-room view; all four numeric alts are replaced after
  direct image review without changing those media relationships.
- AIR by Ahuja Residences lists an air-quality index without a value and calls itself
  a green building without substantiation. Its structured Deluxe Room is 255 sq. ft.,
  while the body says 253; all three one-adult rooms list both single and double beds,
  while the body instead assigns queen and king beds. The body gives the airport as
  8 km away but surroundings says 7 km. Verify these conflicts, sustainability,
  soundproofing, city/garden-view, smart-room and corporate-event claims, all 31
  amenity rows, 12 nearby entries, four broad regional FAQs, and 12 testimonials
  reused from three other property pages. Production supplies no distance for the
  MG Road malls or Cyberhub, so both locales explicitly say the distance was not
  provided. Four numeric hero alts are replaced after direct image review.
- AR Suites KLJ Square's summary contains only an "About" heading, and its marketing
  copy repeatedly makes unverified best-hotel, luxury, gourmet, unmatched-access, and
  state-of-the-art claims. Confirm the three dining venues, Oasis name and 100-person
  capacity, room and view descriptions, all three one-adult room types paired with
  single and double beds, 28 amenity rows, nine nearby entries, and four reviews.
  Kartomania's distance field says only "Go Karting," and "Panaromic" is misspelled
  in all three source room-image alts; both are preserved as source defects. Four
  numeric hero alts are replaced after direct image review.
- Ahuja Residency Noida's metadata calls the property serviced apartments while the
  route presents it as a hotel. Its detail copy says only Studio Rooms have a
  kitchenette but also says every unit has a microwave, refrigerator, and oven. A FAQ
  promises car rentals, and another answers a New Delhi question with a confusing
  claim that the Noida property has several New Delhi locations before describing
  Sunder Nagar. Verify these statements, both one-adult room types paired with single
  and double beds, all 27 repeated amenity rows, 19 nearby entries, and four reviews.
  Production gives no distance for five named attractions, so both locales now state
  that the distance was not provided. The first and fourth hero records show the same
  apartment view; four numeric alts are replaced after direct image review without
  changing the media relationships.
- AR Suites Fontana Bay's metadata description ends with a duplicated, unspaced
  search phrase. The page lists Deluxe and Suite rooms, while its body says only
  Studio Rooms have kitchenettes and its FAQs instead describe 19 one-bedroom and
  five two-bedroom suites. Verify the intended inventory and kitchen scope, both
  one-adult room types paired with single and double beds, all 27 repeated amenity
  rows, 17 nearby distances, and four reviews. Bund Garden appears twice with two
  distances, and "Arboretium" is misspelled in the source place name. Four numeric
  hero alts are replaced after direct image review.
- AR Suites Jewels Royale calls itself a 4-star property without citing its official
  classification. The structured inventory has Studio and Suite rooms, while one FAQ
  also claims Deluxe rooms; the page additionally promises king beds, kitchenettes,
  balconies, and city views even though each structured room lists both single and
  double beds. Its body puts Pune airport 6.7 km away while surroundings says 8 km,
  and mentions a 5.2 km railway distance absent from the nearby list. Verify these
  claims, all 30 repeated amenity rows, ten nearby distances, and four testimonials
  duplicated from KLJ Square. "Arboretium" remains a source spelling defect. Four
  numeric hero alts are replaced after direct image review.
- Some metadata descriptions are missing; naming alternates between Gurgaon and
  Gurugram and between several Cyber City spellings.
- Some floor-plan labels are truncated in the production source itself.
- Several testimonial sets appear generic or hotel-oriented rather than specific to
  the property on which they render. DLF Belaire is a concrete example: its captured
  SEO targets MG Road, its FAQs make unverified 16-lane-expressway and rapid-metro
  claims, its floor-plan labels are truncated, and its testimonials describe hotel
  rooms, dining staff, DLF Square, and Ahuja Residency rather than clearly identifying
  the serviced apartment. These remain owner-verification items in both languages.

The production title row exposes a real Google Reviews link on 12 hotel pages. The
exact public destinations are recorded in `property-google-reviews-2026-08-03.csv`.
The other four hotels and all 25 serviced apartments expose no such link, so the local
template must omit the treatment for those records rather than inventing a rating.
The production treatment is the shared 1030×514 `google-ratings-icon.webp` asset,
displayed at 120×60 and linked to the property-specific Google destination. The local
reconstruction preserves that exact badge and display size only for those 12 verified
properties. The graphic itself depicts five stars even though the live Google ratings
observed during the audit ranged from 4.2 to 4.8, so it must not be treated as live
rating data or supplemented with a hardcoded numeric rating or review count.

Fifteen pages also expose property-specific Google Maps embed URLs. Those exact URLs
remain attached to their corresponding records in the temporary reconstruction
snapshot; pages without an observed production map do not receive a generated one.

These issues must be resolved by an approved content owner before CMS import. Do not
silently normalize them into authoritative facts.

## Temporary media boundary

The reconstruction uses public production media to preserve the visual baseline.
Most files are on `ahujaresidences.com`; 117 captured property-image relationships
use the legacy `digitactix.co.in/clients/ahuja/wp-content/uploads/` host. Ownership,
approved masters, alt text, and final Ahuja-controlled storage remain migration work.

## Exit criteria for replacing the snapshot

- Approved, editor-readable Payload fields cover the optional model above.
- Every property record is reviewed for conflicting copy and factual claims.
- Approved media masters and meaningful alt text live in Ahuja-owned storage.
- Published Payload records drive archive, detail, homepage, and machine-readable
  content from one source.
- Booking-enabled hotels use an approved certified provider handoff with current
  availability and price validation; enquiry-only properties have an approved lead
  destination and privacy contract.
