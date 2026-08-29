# 0003 — Incremental Property cutover

Status: Accepted

Date: 2026-08-21

## Context

The Property pilot proved that one hotel and one serviced apartment can be imported
as localized Payload drafts and rendered through the guest template. Waiting to
switch all 41 Properties together would keep two complete runtime sources until the
last record is ready and would make the final review and rollback unnecessarily
large.

## Decision

Properties move one at a time through one code-owned ownership manifest containing
only slug and property type. It is migration control, not an editor-facing field or
a general feature-flag system.

- A manifest-owned Property reads published Payload content only. Missing, invalid,
  unpublished, or incomplete CMS content never restores the frontend snapshot. Its
  detail route returns 404 and aggregate surfaces omit it while it is unpublished.
- A Property absent from the manifest reads the existing reviewed snapshot only.
- Detail pages, listings, search, homepage cards, route generation and audits use
  the same ownership boundary so one Property cannot appear from two sources.
- Each Property is imported as a draft, reviewed in both locales, backed up with its
  durable media, published, added to the manifest, and removed from the runtime
  frontend sources in one approved slice.
- Before the first manifest entry, published edits and unpublishes must invalidate
  the affected detail, listing, search and homepage output as required by decision
  0002; editor changes cannot depend on a new application deployment.
- The current public URL and booking-provider contract remain unchanged.
- After the final Property moves, delete the manifest and snapshot bridge so Payload
  is the single source rather than a permanent compatibility layer.

Local PostgreSQL and ignored local media are rehearsal targets, not a durable
deletion boundary. A frontend source record is not deleted until the corresponding
database rollback/restore path and Blob objects are verified in the target
environment. Blob objects must also be independently recoverable, or destructive
Media replacement and deletion must remain disabled.

## Consequences

Migration reviews and rollbacks stay property-sized. During the migration, public
listing reads merge two explicitly disjoint sources; this temporary complexity is
deleted after Property 41. No new service, dependency, public endpoint, page builder,
or CMS migration-status field is introduced.

Rollback removes the slug from the ownership manifest and restores its deleted
runtime source from the same reviewed commit, while the Payload record remains an
unpublished or separately recoverable content copy.

## Final state — 2026-08-29

The temporary boundary completed its job and was removed after Property 41. Payload
is now the only Property content and publication source. The checked-in public route
manifest retains the 41 reviewed URL identities independently of publication, so an
unpublished Property returns 404 and disappears from aggregates and the dynamic
sitemap without losing its indexed-route contract or restoring frontend data.

The final cleanup also removed the empty facts/detail/card sources, merge and
localization bridge, ownership manifest and one-time import/publication commands.
Payload draft preview, editor publication and version history remain the operating
workflow. Identity protection now applies to every persisted Property, and route
changes still require an approved URL migration. The booking handoff, publication
filtering, aggregate/detail revalidation, staged migrations, import provenance and
Media replacement/deletion guards remain permanent controls.
