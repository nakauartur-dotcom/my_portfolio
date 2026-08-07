# Design: Admin control of site videos (hide defaults + delete uploaded)

Date: 2026-08-07
Status: Approved by user (2026-08-07, verbal)

## Scope

Full video management from the admin page (`/admin`):

1. Hide/restore any of the 7 built-in default videos (soft hide — files stay in the repo, reversible anytime)
2. Delete uploaded videos permanently (feature already exists — unchanged)

Both lists live in one admin page; hiding a default removes it from the Work strip on the public site, restoring brings it back.

## Data

Persistence lives in Vercel Blob (same store as uploads):

- New blob object `defaults-hidden.json`: `{ videos: string[] }` — array of hidden default video paths (e.g. `/media/IMG_0102.mp4`)
- `readUploadedVideos()` (existing, TTL-cached) gains a sibling `readHiddenDefaults()` / `writeHiddenDefaults()` in `src/lib/videos.ts` — same blob-put pattern (public access, no random suffix, 30s TTL cache)
- Without `BLOB_READ_WRITE_TOKEN` everything degrades: hidden list reads as empty, hide endpoint returns 503 (same behavior as uploads today)

## API

`src/app/api/videos/route.ts` (public route — same route file):

- `GET /api/videos` → `{ items: UploadedVideo[], hidden: string[] }` (hidden is public — it is just file paths)
- `POST /api/videos/hide` — admin-only (requires header `x-admin-password`):
  - body `{ video: string, hidden: boolean }`
  - 401 wrong password; 503 blob not configured; 400 missing/invalid body; 200 `{ ok: true }`
  - idempotent: setting `hidden: true` for an already-hidden path is fine, same for `false`

No changes to `POST /api/videos` (upload) or `DELETE /api/videos?id=` (permanent delete of uploaded videos).

## Admin page (`src/app/admin/page.tsx`)

New section above the uploaded-videos list: **"Site videos"** — the 7 defaults rendered from a static client-side list (paths + titles matching `translations.ts` defaults, so the admin can identify them by name without a language provider):

- Each row: title, file name, and a toggle button — "Hide" when visible, "Restore" when hidden
- Clicking calls `POST /api/videos/hide` with the `x-admin-password` header, then refreshes the hidden state
- Hidden defaults render dimmed (mist/40) with a "Restore" label
- Loading/error handling matches the existing upload section (status text on failure)

Uploaded videos section (list + Delete) stays as is.

## Work strip (`src/components/work.tsx`)

- The existing `/api/videos` fetch in `Work` now also reads `hidden`
- `const items = [...t.work.items, ...extra]` becomes `[...t.work.items.filter((i) => !hidden.includes(i.video)), ...extra]`
- Fetch failure (or empty hidden) → all defaults show (graceful degradation, unchanged)

## Error handling

- No blob token: hide returns 503 → admin shows error text; site still shows all defaults (GET returns `{ items: [], hidden: [] }` without token)
- Network failure on GET: defaults all visible, uploads empty (existing behavior)

## Known limitation

`layout.tsx` JSON-LD still lists all 7 default videos statically (server-rendered, no blob read). A hidden video may still appear in SEO structured data until manually edited. Accepted — not worth per-request blob reads on every page load.

## Testing

- `npx tsc --noEmit` clean
- Browser pass (`/en`, `/pl`): hiding a default removes it from the strip; restoring brings it back; lightbox reflects only visible items
- Admin: Hide/Restore toggles work and persist in the list after reload (with blob token in prod; locally the 503 path shows the expected error)
- No console errors
