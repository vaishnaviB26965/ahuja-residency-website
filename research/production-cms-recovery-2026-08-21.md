# Production CMS recovery evidence

Captured: 2026-08-21

This note records the production repair and its verification. It contains no
credentials, connection strings, database exports, or guest data.

## Incident

- The public Next.js pages continued to return `200` because their content is still
  compiled from frontend snapshots.
- Payload `/admin` and REST requests returned `500` because the existing Supabase
  production project was paused. Runtime logs reported that the configured production
  database tenant could not be found.
- The separate staging Supabase project was also paused. It was not resumed or
  changed during this repair.

## Recovery

- On explicit approval, only the existing `ahuja-residences-production` project was
  resumed. No replacement database, integration, environment variable, or paid-plan
  change was created.
- After Supabase restoration completed, the production database and Payload admin
  were reachable again.
- Migration status showed two applied migrations and the checked-in
  `20260814_174407_property_localization` migration pending. The deployed application
  already queried the localized schema, so both English and Japanese Property API
  requests failed because `properties_locales` did not yet exist.
- A read-only pre-migration check found zero Property records and zero Property
  version records. The pending migration preserves any monolingual fields as English,
  has an explicit down migration, and could not overwrite property content in this
  empty production collection.
- The pending migration was applied once. A subsequent status check reported all
  three repository migrations applied.

## Verification

| Check | Result |
| --- | --- |
| Public homepage | `200` |
| Payload admin | `200` |
| Unauthenticated Users API | `403` |
| English Properties API | `200`, empty collection |
| Japanese Properties API | `200`, empty collection |
| GraphQL endpoint | `404` |
| GraphQL playground | `404` |

The empty Property responses are expected: the production database is repaired, but
the structured WordPress-to-Payload content import has not started. No frontend
snapshot was deleted or switched during this incident repair.

## Follow-up boundary

- Later on 2026-08-21, the existing `ahuja-residences-staging` project was resumed on
  explicit approval. No replacement project or paid-plan change was created.
- A read-only pre-migration check found zero staging Property records and zero
  Property version records. The same pending localization migration was then applied,
  and staging reported all three repository migrations applied. No content was
  imported.
- The staging dashboard reported no backups after restoration. Treat backup/restore
  readiness as unresolved; use repeatable dry-run imports and captured counts, not
  assumed recovery, for the first schema and content rehearsals.
- Confirm backup and restore readiness before production content is introduced.
- Follow the incremental migration and cutover gates in `ROADMAP.md`; do not bulk-copy
  content directly into Production or treat a successful admin load as proof that
  public routes have been cut over to Payload.
