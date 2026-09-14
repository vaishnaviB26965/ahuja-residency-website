# Supplied image audit — 2026-09-14

This follows the image corrections in [the feedback audit](redesign-feedback-2026-09-14.md).
Scope: all **51 uploaded raster files**, every image declaration in **15 HTML
files**, and the dynamic Property/Blog sources in `data.js` and `news.dc.html`.
There are **161 HTML image elements**, **22 distinct referenced uploads**,
**29 unreferenced uploads**, and **81 distinct remote image references**. Template
expressions are resolved through their data rather than counted as missing files.
The design board and media library are reference inventories, not new public routes.

## Confirmed corrections

- ET HospitalityWorld's derivative had been trimmed from a 900×900 source to
  300×251, cutting into the top of the logo. It is now a complete 300×300 WebP at
  a new URL so an older optimized response cannot mask the correction. Logo boxes
  also cap their width to their parent. The other three publication masters retain
  the complete supplied artwork.
- Blog covers contain printed branding and headlines. The supplied 3:2 cover
  treatment clips the left/right artwork. New-mode listing/related cards now use
  a 16:9 contain frame; the detail hero also contains its complete artwork. The
  hover enlargement was removed because it reintroduced clipping. This intentional
  departure follows the user's explicit requirement not to cut image content.
- The conference image had used a 500×333 supplied copy. Another supplied upload
  contains the same full photograph at 2048×1365; a 1600px derivative now replaces
  the smaller copy. No invented detail or artificial upscaling was used.
- Homepage and Events boardroom photos are the same source. They now share one
  optimized asset instead of storing two copies.
- The homepage Events tile now points to `/restaurants-banquet/?design=new`, the
  actual supplied Events composition. `/meetings/` is the narrower meeting-room
  detail page and was incorrectly used as the tile destination.

## Method and boundaries

Every uploaded raster was decoded, dimensions checked, and visually inspected in
contact sheets; active optimized artwork was compared with its supplied master.
A normalized pixel comparison was used to locate candidates, then source/subject
and proportions were checked; a nearest match alone was not treated as proof.
The 22 portrait URLs exactly match existing About content. Fifty-two remote URLs
match the source-URL hash in imported Media filenames (including full-resolution
Blog originals); four SAGE media-library URLs resolve to the corresponding imported
Digitactix-source assets; three source-library strings are incomplete URLs.

Public CMS records remain authoritative for property identities, gallery ordering
and room assignments. The source claims HAYs image 15 is a suite, but the photo is
of a rooftop pool. It must not be assigned to a bookable room on that basis. HAYs,
SAGE and other property gallery orders differ from the exploratory `data.js`; their
supplied photos are accounted for in Media, not silently relabelled or assigned to
new room types. The `data.js` records have no photos for Parklane, DLF Crest or Mahindra Luminare;
the implemented pages use their existing verified CMS photography, not placeholders.
Managed Housing deliberately retains its verified corporate content/photography;
the broader Long Stays proposal and its four photos are accounted for as references,
not represented as an approved new offer. These existing boundaries are in ROADMAP.md.

The local design HTML cannot be rendered by the available browser policy. This audit
uses its actual image files and source declarations, plus the rendered local website;
it does not claim a pixel-diff comparison against rendered design HTML.

## Local review delivery

This machine's NAT64 DNS response caused Next's image optimizer to reject some
uncached public Blob images. The existing private-IP guard remains intact. The
52 matched supplied-reference Media files and 101 additional Media files rendered
on the audited pages were copied from the approved public
Blob host into ignored local storage, and only their local database storage prefix
was switched to empty. No property/post image relationships, filenames, shared CMS
records, Blob objects or deployed application settings were changed. This is a
local review fixture; it is not a shared-data migration or publication step.

Lint, TypeScript, locale/route audits and all 176 tests pass. The production build
completed with 325 generated pages; the local review runs that built application.

## Browser verification

After repairing local media delivery, all visible images loaded with no horizontal
page overflow in 36 checks: Home, About, Restaurants, Events, Meetings, Blog, All
Stays, Gurugram, Managed Housing, HAYs, AIR and SAGE at 320, 798 and 1440px. Each
rendered image was scrolled into view to exercise native lazy loading. The supplied
Events composition is `/restaurants-banquet/`; `/meetings/` was checked additionally.
All nine supplied HAYs photos were opened in the gallery; each loaded with contain
fitting and Escape closed the dialog. Current-mode Blog retains its original
component/header. Before/after screenshots confirmed complete ET artwork and the
restored Blog cover edges, including printed branding.
The final built homepage Events tile was clicked and reached
`/restaurants-banquet/?design=new`, rendering the three supplied Events images.

Correctness: asset references resolve in both locales; new-mode cards and detail
heroes preserve complete editorial artwork. Accessibility: labelled links, alt
semantics, focus styles and native gallery controls remain intact; removing hover
zoom also removes motion. Security/data loss: no application request guards,
booking code, shared data or property/post relationships changed. Complexity:
existing components and CSS suffice; one duplicate asset and obsolete zoom classes
were deleted, with no dependencies, client state or image abstractions added.

## Every uploaded image

Paths below are relative to `/Users/akshay/Downloads/AR preliminary designs/`.
Unreferenced means no current HTML/data/CSS image placement; it does not mean missing
from an implemented page. Screenshots and alternate logos are not guest-facing assets.

| Supplied file | Dimensions | Placement / outcome |
| --- | --- | --- |
| `uploads/Screenshot 2026-08-09 at 4.44.51 PM.png` | 1968×1234 | Unreferenced reference screenshot. |
| `uploads/Screenshot 2026-08-11 at 1.49.32 PM.png` | 1002×984 | Unreferenced reference screenshot. |
| `uploads/Screenshot 2026-08-13 at 2.15.10 PM.png` | 2870×1298 | Unreferenced reference screenshot. |
| `uploads/Screenshot 2026-08-13 at 2.31.59 PM.png` | 1260×272 | Unreferenced reference screenshot. |
| `uploads/Screenshot 2026-08-13 at 3.02.18 PM.png` | 1814×376 | Unreferenced reference screenshot. |
| `uploads/Screenshot 2026-08-13 at 3.42.09 PM.png` | 642×366 | Unreferenced reference screenshot. |
| `uploads/Screenshot 2026-08-13 at 4.20.00 PM.png` | 2872×1004 | Unreferenced reference screenshot. |
| `uploads/Screenshot 2026-08-13 at 8.08.18 PM.png` | 2798×676 | Unreferenced reference screenshot. |
| `uploads/Screenshot 2026-08-13 at 8.36.35 PM.png` | 1838×1144 | Unreferenced reference screenshot. |
| `uploads/Screenshot 2026-08-13 at 8.37.12 PM.png` | 1814×1100 | Unreferenced reference screenshot. |
| `uploads/fe-logo-cropped.png` | 1280×93 | Financial Express: complete supplied cropped-logo version (the alternate tagline file is unused). |
| `uploads/hero-balcony-flipped.png` | 2560×1707 | Unreferenced alternative; no supplied page placement. |
| `uploads/pasted-1786319053811-0.png` | 1920×964 | Shared header/footer: same complete brand artwork, existing colour/white variants. |
| `uploads/pasted-1786482054887-0.png` | 2560×1707 | Unreferenced alternative; no supplied page placement. |
| `uploads/pasted-1786482255404-0.png` | 1600×1067 | Unreferenced alternative; no supplied page placement. Byte-identical to `pasted-1786482356224-0.png`, `pasted-1786482819865-0.png`, `pasted-1786482819981-0.png`. |
| `uploads/pasted-1786482356224-0.png` | 1600×1067 | Unreferenced alternative; no supplied page placement. Byte-identical to `pasted-1786482255404-0.png`, `pasted-1786482819865-0.png`, `pasted-1786482819981-0.png`. |
| `uploads/pasted-1786482367881-0.png` | 2560×1707 | AIR facade: verified existing CMS photograph; homepage hero position 50% 55%. |
| `uploads/pasted-1786482428816-0.png` | 1920×1280 | Unreferenced alternative; no supplied page placement. |
| `uploads/pasted-1786482591284-0.png` | 2560×1707 | Unreferenced alternative; no supplied page placement. |
| `uploads/pasted-1786482646472-0.png` | 2560×1707 | Unreferenced alternative; no supplied page placement. |
| `uploads/pasted-1786482819865-0.png` | 1600×1067 | Unreferenced alternative; no supplied page placement. Byte-identical to `pasted-1786482255404-0.png`, `pasted-1786482356224-0.png`, `pasted-1786482819981-0.png`. |
| `uploads/pasted-1786482819981-0.png` | 1600×1067 | Unreferenced alternative; no supplied page placement. Byte-identical to `pasted-1786482255404-0.png`, `pasted-1786482356224-0.png`, `pasted-1786482819865-0.png`. |
| `uploads/pasted-1786483018556-0.png` | 1920×1280 | Unreferenced alternative; no supplied page placement. |
| `uploads/pasted-1786654997970-0.png` | 2048×1365 | SAGE: selected in local New design homepage image. |
| `uploads/pasted-1786655094748-0.png` | 2560×1706 | AIR premium guest room: selected in local New design homepage image. |
| `uploads/pasted-1786655118137-0.png` | 1200×1000 | Jewels Royale suite: selected in local New design homepage image. |
| `uploads/pasted-1786655152265-0.png` | 2560×1707 | KLJ twin room: selected in local New design homepage image. |
| `uploads/pasted-1786655292071-0.png` | 2560×1706 | Sohna suite: selected in local New design homepage image. |
| `uploads/pasted-1786655686431-0.png` | 1200×1000 | Unreferenced alternative; no supplied page placement. Byte-identical to `pasted-1786655842298-0.png`. |
| `uploads/pasted-1786655691172-0.png` | 876×584 | Unreferenced alternative; no supplied page placement. Byte-identical to `pasted-1786655847198-0.png`. |
| `uploads/pasted-1786655842298-0.png` | 1200×1000 | Hotels category: matching complete master, responsive cover frame. |
| `uploads/pasted-1786655847198-0.png` | 876×584 | Apartments category: matching complete master, responsive cover frame. |
| `uploads/pasted-1786657057569-0.png` | 498×130 | Forbes: complete optimized artwork. |
| `uploads/pasted-1786657764667-0.png` | 900×900 | FIXED: restore full square ET artwork; old 300×251 crop removed. |
| `uploads/pasted-1786657983897-0.png` | 1280×150 | Unreferenced alternative; no supplied page placement. |
| `uploads/pasted-1786658000688-0.png` | 900×900 | Unreferenced alternative; no supplied page placement. |
| `uploads/pasted-1786658608751-0.png` | 1474×459 | Unreferenced alternative; no supplied page placement. |
| `uploads/pasted-1786663954777-0.png` | 900×600 | Story: matching complete archival master; 50% 45% framing. |
| `uploads/pasted-1786664283369-0.png` | 2048×1365 | Homepage Dining: matching 1600px derivative. |
| `uploads/pasted-1786664322783-0.png` | 2048×1365 | Higher-resolution master of the active conference image; now used for the optimized derivative. |
| `uploads/pasted-1786664335480-0.png` | 1024×691 | Homepage Events: complete AIR boardroom; shared air-boardroom.webp. |
| `uploads/pasted-1786677404537-0.png` | 500×178 | Hotelier India: complete red/black artwork; no content crop. |
| `uploads/pasted-1786741337922-0.png` | 2048×1365 | Café Breeze: matching 1600px derivative. |
| `uploads/pasted-1786741357038-0.png` | 2048×1365 | Dining hero: matching 1600px derivative. |
| `uploads/pasted-1786741384357-0.png` | 2560×1706 | Unreferenced alternative; no supplied page placement. |
| `uploads/pasted-1786742214344-0.png` | 863×575 | Asagao bar: matching complete 863px source; no upscaling of master. |
| `uploads/pasted-1786742260394-0.png` | 500×333 | UPGRADED: same conference photo from supplied 2048px master; 1600px derivative replaces 500px copy. |
| `uploads/pasted-1786742265884-0.png` | 704×435 | Banquet: matching complete 704px source; larger original not supplied. |
| `uploads/pasted-1786742293831-0.png` | 1024×691 | Unreferenced alternative; no supplied page placement. Byte-identical to `pasted-1786664335480-0.png`, `pasted-1786742378289-0.png`. |
| `uploads/pasted-1786742312031-0.png` | 473×320 | Unreferenced alternative; no supplied page placement. |
| `uploads/pasted-1786742378289-0.png` | 1024×691 | Events boardroom: identical source to homepage Events; duplicate optimized file removed. |

## Every remote image reference

Imported means available in the existing CMS Media, not necessarily selected as the
first image in every exploratory mockup placement. Source hashes identify imports;
page roles and subject matter remain separately verified.

| Supplied image URL | Source files | Outcome |
| --- | --- | --- |
| [2025/03/45657.jpg](https://ahujaresidences.com/wp-content/uploads/2025/03/45657.jpg) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/03/98551.jpg](https://ahujaresidences.com/wp-content/uploads/2025/03/98551.jpg) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/04/1714373807-1.jpg](https://ahujaresidences.com/wp-content/uploads/2025/04/1714373807-1.jpg) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/04/1714376524-1-1.jpg](https://ahujaresidences.com/wp-content/uploads/2025/04/1714376524-1-1.jpg) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/04/1714377452-1-1.jpg](https://ahujaresidences.com/wp-content/uploads/2025/04/1714377452-1-1.jpg) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/04/1714378973-1-1.jpg](https://ahujaresidences.com/wp-content/uploads/2025/04/1714378973-1-1.jpg) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/04/1715840266-1.jpg](https://ahujaresidences.com/wp-content/uploads/2025/04/1715840266-1.jpg) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/04/45703-1.jpg](https://ahujaresidences.com/wp-content/uploads/2025/04/45703-1.jpg) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/04/57486.jpg](https://ahujaresidences.com/wp-content/uploads/2025/04/57486.jpg) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/04/57776.png](https://ahujaresidences.com/wp-content/uploads/2025/04/57776.png) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/04/63276-1.jpg](https://ahujaresidences.com/wp-content/uploads/2025/04/63276-1.jpg) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/04/90586.jpg](https://ahujaresidences.com/wp-content/uploads/2025/04/90586.jpg) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/04/95211-1.jpg](https://ahujaresidences.com/wp-content/uploads/2025/04/95211-1.jpg) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/04/Copy-of-DSC01314-3-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/04/Copy-of-DSC01314-3-scaled.jpg) | `Ahuja Residences Redesign.dc.html`, `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/04/DSC01863-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/04/DSC01863-scaled.jpg) | `Ahuja Residences Redesign.dc.html`, `data.js`, `long-stays.dc.html`, `media-library.html` | Imported source identity matched. |
| [2025/05/1715840435-3-1.jpg](https://ahujaresidences.com/wp-content/uploads/2025/05/1715840435-3-1.jpg) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/05/1717655540-1.jpg](https://ahujaresidences.com/wp-content/uploads/2025/05/1717655540-1.jpg) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/05/68701-1.jpg](https://ahujaresidences.com/wp-content/uploads/2025/05/68701-1.jpg) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/05/CITY-CENTRE_SUITEROOM_TV-FACING_2-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/05/CITY-CENTRE_SUITEROOM_TV-FACING_2-scaled.jpg) | `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/05/CITY-CENTRE_SUPERIOR-ROOM_INTERIOR-1-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/05/CITY-CENTRE_SUPERIOR-ROOM_INTERIOR-1-scaled.jpg) | `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/05/CITY-CENTRE_SUPERIOR_GROUND-FLOOR-GARDEN-VIEW-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/05/CITY-CENTRE_SUPERIOR_GROUND-FLOOR-GARDEN-VIEW-scaled.jpg) | `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/05/Copy-of-DSC015](https://ahujaresidences.com/wp-content/uploads/2025/05/Copy-of-DSC015) | `media-library.html` | Incomplete URL in reference library; do not publish. |
| [2025/05/Copy-of-DSC01513-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/05/Copy-of-DSC01513-scaled.jpg) | `media-library.html` | Library host differs; full image imported from the data.js Digitactix URL. |
| [2025/05/Copy-of-DSC01525-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/05/Copy-of-DSC01525-scaled.jpg) | `media-library.html` | Library host differs; full image imported from the data.js Digitactix URL. |
| [2025/05/Copy-of-DSC016](https://ahujaresidences.com/wp-content/uploads/2025/05/Copy-of-DSC016) | `media-library.html` | Incomplete URL in reference library; do not publish. |
| [2025/05/Copy-of-DSC01676-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/05/Copy-of-DSC01676-scaled.jpg) | `media-library.html` | Library host differs; full image imported from the data.js Digitactix URL. |
| [2025/05/Copy-of-DSC03157-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/05/Copy-of-DSC03157-scaled.jpg) | `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/05/Copy-of-DSC06434-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/05/Copy-of-DSC06434-scaled.jpg) | `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/05/Copy-of-DSC06464-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/05/Copy-of-DSC06464-scaled.jpg) | `Ahuja Residences Redesign.dc.html`, `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/05/MAYFIELD_ATRIUM_VIEW-FROM-TOP-FLOOR_4-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/05/MAYFIELD_ATRIUM_VIEW-FROM-TOP-FLOOR_4-scaled.jpg) | `Ahuja Residences Redesign.dc.html`, `data.js`, `destination-gurugram.dc.html`, `home.dc.html`, `media-library.html` | Imported source identity matched. |
| [2025/05/Rashmi-Ahuja.jpg](https://ahujaresidences.com/wp-content/uploads/2025/05/Rashmi-Ahuja.jpg) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/05/SAGE](https://ahujaresidences.com/wp-content/uploads/2025/05/SAGE) | `media-library.html` | Incomplete URL in reference library; do not publish. |
| [2025/05/SAGE-RESTAURANT_3-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/05/SAGE-RESTAURANT_3-scaled.jpg) | `media-library.html` | Library host differs; full image imported from the data.js Digitactix URL. |
| [2025/05/Superior-Room-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/05/Superior-Room-scaled.jpg) | `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/05/ffffff.jpg](https://ahujaresidences.com/wp-content/uploads/2025/05/ffffff.jpg) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/05/manish-kumar_imresizer.jpg](https://ahujaresidences.com/wp-content/uploads/2025/05/manish-kumar_imresizer.jpg) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/05/pradeep-sharma.jpg](https://ahujaresidences.com/wp-content/uploads/2025/05/pradeep-sharma.jpg) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/07/2M9A5440-copy-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/07/2M9A5440-copy-scaled.jpg) | `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/07/2M9A5718-copy-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/07/2M9A5718-copy-scaled.jpg) | `Ahuja Residences Redesign.dc.html`, `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/07/BANQUET-2-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/07/BANQUET-2-scaled.jpg) | `Ahuja Residences Redesign.dc.html`, `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/07/Copy-of-DSC03065-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/07/Copy-of-DSC03065-scaled.jpg) | `Ahuja Residences Redesign.dc.html`, `data.js`, `long-stays.dc.html`, `media-library.html` | Imported source identity matched. |
| [2025/07/Copy-of-DSC03102-copy-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/07/Copy-of-DSC03102-copy-scaled.jpg) | `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/07/Copy-of-DSC06682-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/07/Copy-of-DSC06682-scaled.jpg) | `Ahuja Residences Redesign.dc.html`, `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/07/Copy-of-MAYFIELD_ATRIUM-AREA_2-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/07/Copy-of-MAYFIELD_ATRIUM-AREA_2-scaled.jpg) | `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/07/MAYFIELD_ATRIUM-AREA_7-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/07/MAYFIELD_ATRIUM-AREA_7-scaled.jpg) | `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/09/Sonal-Pathak_new.webp](https://ahujaresidences.com/wp-content/uploads/2025/09/Sonal-Pathak_new.webp) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/09/rakesh-sharma.jpg](https://ahujaresidences.com/wp-content/uploads/2025/09/rakesh-sharma.jpg) | `team.dc.html` | Exact URL in About content; complete portrait. |
| [2025/10/AR-Suites-Sohna-Road-1-scaled.webp](https://ahujaresidences.com/wp-content/uploads/2025/10/AR-Suites-Sohna-Road-1-scaled.webp) | `Ahuja Residences Redesign.dc.html`, `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/10/AR-Suites-Sohna-Road-11-scaled.webp](https://ahujaresidences.com/wp-content/uploads/2025/10/AR-Suites-Sohna-Road-11-scaled.webp) | `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/10/AR-Suites-Sohna-Road-2-scaled.webp](https://ahujaresidences.com/wp-content/uploads/2025/10/AR-Suites-Sohna-Road-2-scaled.webp) | `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/10/AR-Suites-Sohna-Road-4-scaled.webp](https://ahujaresidences.com/wp-content/uploads/2025/10/AR-Suites-Sohna-Road-4-scaled.webp) | `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/10/AR-Suites-Sohna-Road-5-scaled.webp](https://ahujaresidences.com/wp-content/uploads/2025/10/AR-Suites-Sohna-Road-5-scaled.webp) | `Ahuja Residences Redesign.dc.html`, `data.js`, `long-stays.dc.html`, `media-library.html` | Imported source identity matched. |
| [2025/10/AR-Suites-Sohna-Road-9-scaled.webp](https://ahujaresidences.com/wp-content/uploads/2025/10/AR-Suites-Sohna-Road-9-scaled.webp) | `Ahuja Residences Redesign.dc.html`, `data.js`, `long-stays.dc.html`, `media-library.html` | Imported source identity matched. |
| [2025/10/Ahuja-Residency-GCR-10-scaled.webp](https://ahujaresidences.com/wp-content/uploads/2025/10/Ahuja-Residency-GCR-10-scaled.webp) | `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/10/Ahuja-Residency-GCR-11-scaled.webp](https://ahujaresidences.com/wp-content/uploads/2025/10/Ahuja-Residency-GCR-11-scaled.webp) | `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/10/Ahuja-Residency-GCR-12-scaled.webp](https://ahujaresidences.com/wp-content/uploads/2025/10/Ahuja-Residency-GCR-12-scaled.webp) | `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/10/Ahuja-Residency-GCR-4-scaled.webp](https://ahujaresidences.com/wp-content/uploads/2025/10/Ahuja-Residency-GCR-4-scaled.webp) | `Ahuja Residences Redesign.dc.html`, `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/10/Ahuja-Residency-GCR-7-scaled.webp](https://ahujaresidences.com/wp-content/uploads/2025/10/Ahuja-Residency-GCR-7-scaled.webp) | `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/10/Ahuja-Residency-GCR-8-scaled.webp](https://ahujaresidences.com/wp-content/uploads/2025/10/Ahuja-Residency-GCR-8-scaled.webp) | `Ahuja Residences Redesign.dc.html`, `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/11/hays-new-image-10-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/11/hays-new-image-10-scaled.jpg) | `Ahuja Residences Redesign.dc.html`, `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/11/hays-new-image-11-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/11/hays-new-image-11-scaled.jpg) | `Ahuja Residences Redesign.dc.html`, `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/11/hays-new-image-15-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/11/hays-new-image-15-scaled.jpg) | `Ahuja Residences Redesign.dc.html`, `data.js`, `home.dc.html`, `media-library.html` | Imported source identity matched. Rooftop pool, not a suite photo. |
| [2025/11/hays-new-image-2-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/11/hays-new-image-2-scaled.jpg) | `Ahuja Residences Redesign.dc.html`, `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/11/hays-new-image-3-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/11/hays-new-image-3-scaled.jpg) | `Ahuja Residences Redesign.dc.html`, `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/11/hays-new-image-5-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/11/hays-new-image-5-scaled.jpg) | `Ahuja Residences Redesign.dc.html`, `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/11/hays-new-image-6-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/11/hays-new-image-6-scaled.jpg) | `Ahuja Residences Redesign.dc.html`, `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/11/hays-new-image-8-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/11/hays-new-image-8-scaled.jpg) | `Ahuja Residences Redesign.dc.html`, `data.js`, `media-library.html` | Imported source identity matched. |
| [2025/11/hays-new-image-9-scaled.jpg](https://ahujaresidences.com/wp-content/uploads/2025/11/hays-new-image-9-scaled.jpg) | `Ahuja Residences Redesign.dc.html`, `data.js`, `media-library.html` | Imported source identity matched. |
| [2026/06/Ahuja-Blog-1-3-1024x577.webp](https://ahujaresidences.com/wp-content/uploads/2026/06/Ahuja-Blog-1-3-1024x577.webp) | `news.dc.html` | Full-resolution original matched to the corresponding published post; clipping corrected. |
| [2026/06/Ahuja-Blog-2-3-1024x577.webp](https://ahujaresidences.com/wp-content/uploads/2026/06/Ahuja-Blog-2-3-1024x577.webp) | `news.dc.html` | Full-resolution original matched to the corresponding published post; clipping corrected. |
| [2026/06/Ahuja-Blog-3-3-1024x577.webp](https://ahujaresidences.com/wp-content/uploads/2026/06/Ahuja-Blog-3-3-1024x577.webp) | `news.dc.html` | Full-resolution original matched to the corresponding published post; clipping corrected. |
| [2026/07/Ahuja-Blog-1-1-1024x577.webp](https://ahujaresidences.com/wp-content/uploads/2026/07/Ahuja-Blog-1-1-1024x577.webp) | `news.dc.html` | Full-resolution original matched to the corresponding published post; clipping corrected. |
| [2026/07/Ahuja-Blog-3-1-1024x577.webp](https://ahujaresidences.com/wp-content/uploads/2026/07/Ahuja-Blog-3-1-1024x577.webp) | `news.dc.html` | Full-resolution original matched to the corresponding published post; clipping corrected. |
| [2026/08/Ahuja-Blog-1-1-1024x577.webp](https://ahujaresidences.com/wp-content/uploads/2026/08/Ahuja-Blog-1-1-1024x577.webp) | `news.dc.html` | Full-resolution original matched to the corresponding published post; clipping corrected. |
| [2026/08/Ahuja-Blog-2-1-1024x577.webp](https://ahujaresidences.com/wp-content/uploads/2026/08/Ahuja-Blog-2-1-1024x577.webp) | `news.dc.html` | Full-resolution original matched to the corresponding published post; clipping corrected. |
| [2026/08/Ahuja-Blog-2-1024x577.webp](https://ahujaresidences.com/wp-content/uploads/2026/08/Ahuja-Blog-2-1024x577.webp) | `news.dc.html` | Full-resolution original matched to the corresponding published post; clipping corrected. |
| [2026/08/Ahuja-Blog-3-1-1024x577.webp](https://ahujaresidences.com/wp-content/uploads/2026/08/Ahuja-Blog-3-1-1024x577.webp) | `news.dc.html` | Full-resolution original matched to the corresponding published post; clipping corrected. |
| [2025/05/Copy-of-DSC01513-scaled.jpg](https://digitactix.co.in/clients/ahuja/wp-content/uploads/2025/05/Copy-of-DSC01513-scaled.jpg) | `data.js` | Imported source identity matched. |
| [2025/05/Copy-of-DSC01525-scaled.jpg](https://digitactix.co.in/clients/ahuja/wp-content/uploads/2025/05/Copy-of-DSC01525-scaled.jpg) | `data.js` | Imported source identity matched. |
| [2025/05/Copy-of-DSC01676-scaled.jpg](https://digitactix.co.in/clients/ahuja/wp-content/uploads/2025/05/Copy-of-DSC01676-scaled.jpg) | `data.js` | Imported source identity matched. |
| [2025/05/SAGE-RESTAURANT_3-scaled.jpg](https://digitactix.co.in/clients/ahuja/wp-content/uploads/2025/05/SAGE-RESTAURANT_3-scaled.jpg) | `data.js` | Imported source identity matched. |
