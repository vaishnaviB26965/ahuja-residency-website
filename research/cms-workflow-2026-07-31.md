# CMS editorial workflow evidence

Captured: 2026-07-31

This note records stakeholder answers supplied during discovery and observations from
read-only access to the production WordPress admin. It is dated evidence, not a final
operating-model or CMS-workflow decision.

## Current operating workflow

- The agency performs website updates today.
- Blog updates are the most frequent routine change and are handled by the agency.
- For a property update, Ahuja Residences supplies the details to the agency. The
  agency prepares the change and shares a test or preview link. Ahuja reviews and
  approves it, after which the agency publishes it.
- The agency provided the current page templates.
- When content does not fit a template, the agency adapts the content to the existing
  template rather than asking Ahuja to configure a new layout.

## Authenticated CMS observations

- Production WordPress access is strictly read-only for this project. No content,
  plugin, backup, setting, user, credential, or update action is permitted.
- WordPress contains 24 published records in the standard Pages collection. Drafts
  are outside the agreed migration scope.
- Properties are stored separately in the `ap_product` custom post type shown as
  **Advanced Products** in the admin.
- Advanced Products contains 41 published property records: 16 hotel records under
  `/hotels/` and 25 serviced-apartment records under `/service-apartments/`.
- The property list exposes Branch, Category, Services, Location, and How many days
  taxonomies. All 41 published records use the Accommodation branch. Category and
  Location currently repeat the city, while Services is unused.

## Product implications to validate

- Preserve a stable preview link and an explicit Ahuja approval step before property
  changes reach production.
- Test blog authoring first because it is the highest-frequency editorial workflow.
- Model properties as structured records rendered by approved templates; do not
  migrate WordPress page-builder markup or make editors assemble property layouts.
- Capture the agency's undocumented template rules, including required fields, image
  dimensions, copy limits, SEO practices, booking identifiers, and exception handling.
- Keep Ahuja ownership separate from day-to-day operation: Ahuja should own the CMS,
  data, media, accounts, and approval authority even if the agency remains an editor
  or publisher.
- Record who drafted, approved, and published material property changes.

## Open operating-model question

Confirm whether the target workflow remains agency-operated or whether Ahuja staff
should directly publish blogs and routine property changes. The CMS should support
scoped agency access and Ahuja ownership in either case, but the answer changes role
design, training, support, and acceptance testing.
