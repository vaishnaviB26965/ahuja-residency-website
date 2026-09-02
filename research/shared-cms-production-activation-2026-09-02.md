# Shared CMS Production activation — 2026-09-02

This is the dated evidence for activating the shared CMS data plane accepted in
decision 0004. It records identifiers and checks, not credentials or guest data.

## Released application

- Main fast-forwarded from `06f8e26` to `304a20d0c71e29779598a3c6ac58df1f2a3dc361`.
- Production deployment: `dpl_E8AFRynxiVnevQE6ioko6Kv7W1G7`.
- Public alias: `https://ahuja-residences-website.vercel.app`.
- Vercel reported Next.js, Production, Ready, Mumbai `bom1`, and three Node.js
  function runtimes. Hosted build time from build start to Ready was 163 seconds.
- The existing `ahujaresidences.com` domain was not changed.

The clean release worktree passed lint, strict TypeScript, 173 Node tests, locale and
route audits, and a 325-page optimized build against the shared CMS. Vercel repeated
the tests, audits, TypeScript and production build successfully.

## Data-plane gate

Production's server-only `DATABASE_URL` was repointed to the same reviewed transaction
pooler used by protected Preview. The matching sensitive `BLOB_READ_WRITE_TOKEN` was
added to Production. The existing Production `PAYLOAD_SECRET` was retained unchanged.
The application reads only those three values for its Payload data and media runtime;
unrelated provider-managed environment values were not changed.

The shared database migration ledger contained all 16 checked-in migrations through
`20260831_233243_web_story_visual_layers`. A fresh custom-format PostgreSQL dump was
restored into an empty PostgreSQL 17 database with `--exit-on-error`. Live and restored
counts matched:

| Record family | Total | Published |
| --- | ---: | ---: |
| Media | 1,079 | n/a |
| Properties | 41 | 41 |
| Posts | 62 | 62 |
| Venues | 16 | 16 |
| FAQs | 69 | n/a |
| Testimonials | 89 | n/a |
| Pages | 3 | 3 |
| Web Stories | 31 | 31 |

The privately retained database archive has SHA-256
`254b05dbb86d4bf6670f3baecce0b4ee9bf25698763e82a4193f2c35aa6f1477`.

All 1,079 persisted Media URLs used the selected retained Blob hostname. Every object
downloaded successfully, matched its recorded non-zero byte size, and received an
individual SHA-256. A fresh extraction of the sealed archive passed all 1,079 checksum
checks. The private media archive has SHA-256
`5e04084a17d1e5461abb7d51adfa1f522d4e059735453daf61636b416bf105ef`.
Both archives remain outside the repository and contain no application source.

The old Production database tenant could not be reached: its retained provider
connection returned a tenant-not-found response. That is consistent with the prior
Production CMS never having been activated. Its environment reference was preserved;
no replacement resource was created and no working shared credential was rotated.

## Production verification

The public alias returned `200` for `/`, `/?design=new`, a representative Property,
Blogs, FAQs, Testimonials, Web Stories and `/admin`. The explicit new-design URL sent
`x-robots-tag: noindex, nofollow`. Anonymous `/api/users?limit=1` returned `403`, and
the disabled GraphQL and playground routes returned `404`.

A browser pass verified the current homepage retained its legacy presentation and the
new homepage rendered its complete CMS-backed content, all-property carousel and
images after normal viewport entry. No deployment-scoped error or fatal runtime logs
were recorded after the checks.

## Remaining operational proof

The first authenticated editor lifecycle still requires an approved administrator
session. Verify a private Preview draft, then publish, unpublish and republish it only
through Production Payload and check the detail, aggregate and sitemap consumers. A
local API override or access-control bypass is not acceptable evidence.
