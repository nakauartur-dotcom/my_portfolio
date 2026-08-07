# Design: Content edits + client video upload

Date: 2026-08-07
Status: Approved by user (2026-08-07, verbal)

## Scope

Four changes to the Artur portfolio site:

1. Replace contact email everywhere with `bookmesanctuary@zohomail.eu`
2. Replace About copy with the client's new text + add a 4-item stats block
3. Rename all 7 work videos to brand/client project names
4. Add a password-protected admin page where the client can upload videos with titles; uploaded videos appear on the site's Work strip

## 1. Email

- `src/i18n/translations.ts` (en + pl `book.email`): `antonsokol1542@mail.ru` → `bookmesanctuary@zohomail.eu`
- `src/lib/site.ts` (`CONTACT.email`): same replacement
- Footer, booking form, JSON-LD already read from these sources — no component changes needed

## 2. About section

Replace `about.p1`, `about.p2`, `about.p3` in both languages with the new copy:

- EN (verbatim from client):
  - "6 years behind the camera taught me one thing — people remember feelings, not transitions."
  - "I'm Artur, a videographer based in Gdańsk. From filming to editing and color grading, every project stays with one person from start to finish."
  - "I create commercial films with a cinematic approach, focusing on atmosphere, honest moments and timeless visuals."
  - "One person. One vision. One finished film."
- PL: faithful Polish translation of the same four paragraphs

Add a stats block below the paragraphs in the About left column (`src/components/about.tsx`):

- 01 — 6+ years / in video production
- 02 — 65+ projects / completed
- 03 — Based in Gdańsk / available across Poland
- 04 — One person / from concept to delivery

Styling: numbered row matching the site's existing `01`-label language — sage sans label (`font-sans text-[11px] tracking-[0.2em] text-sage`), serif number (Bitter), mist caption. Row layout: number left, label right, hairline dividers between rows (border-t border-cream/10), consistent with equipment list rhythm.

Stats text goes through `translations` (en + pl), rendered in `about.tsx`.

Equipment showcase (kit) stays unchanged.

## 3. Video titles

Update `work.items` titles in both `en` and `pl` dictionaries (brand names — no translation):

| File | New title | New category |
|---|---|---|
| IMG_1208 | The art of night work | Commercial |
| IMG_0102 | Black Afgano | Commercial |
| IMG_0107 | Black Afgano | Commercial |
| IMG_0363 | For music band | Music video |
| IMG_0554 | Marie Ceramics | Commercial |
| IMG_0925 | For Cut & Punch | Commercial |
| IMG_0979 | Elektroniczny Cybuch | Commercial |

Durations, video paths, posters, spans, ratios unchanged. JSON-LD VideoObject names in `layout.tsx` read from translations automatically.

## 4. Client video upload

### Architecture

- Storage: **Vercel Blob** — video files + poster images + `videos.json` metadata document. Requires env var `BLOB_READ_WRITE_TOKEN` in Vercel. When unset, everything degrades gracefully: admin shows setup notice, Work strip shows only the default 7 items.
- Dependency added: `@vercel/blob` (official SDK, free tier 500 MB).
- Admin access: hidden route `/admin`, password from env `ADMIN_PASSWORD`. No link in navigation.

### Routes / files

- `src/app/admin/page.tsx` — client component: password gate (sessionStorage after login), upload form, uploaded-video list with delete buttons.
- `src/app/api/videos/route.ts` — REST API, all endpoints validate password from request header `x-admin-password` against `process.env.ADMIN_PASSWORD`:
  - `POST /api/videos` — multipart form: `video` (MP4), `poster` (JPEG), `title`, `category`. Uploads both files to Blob with unique prefixes (`videos/<timestamp>/`), then reads `videos.json` from Blob, appends the new item, writes it back. Returns the new item.
  - `GET /api/videos` — returns merged item list: the 7 defaults (from translations, built server-side) + uploaded items from `videos.json`. In-memory cache with short TTL (e.g. 30 s) to limit blob reads.
  - `DELETE /api/videos?id=<id>` — removes item from `videos.json` and deletes its blob files.
- `src/lib/videos.ts` — shared helpers: blob client initialization (null when no token), `readVideos()`, `writeVideos(items)`, `defaultItems()` (from translations EN), item type `UploadedVideo`.

### Upload form behaviour (client-side)

- Video file input (accept video/mp4), title input (required), category select (Wedding / Event / Commercial / Music video / Documentary / Other).
- On submit: read duration from `<video>` element metadata; capture poster client-side — load video, seek to ~0.1 s, draw to canvas (scaled, max 480 px wide JPEG q0.8), toBlob; post both blobs via `FormData` to `/api/videos`.
- Client-side limits: video ≤ 150 MB, ≤ 2 minutes (warning, not block).

### Work strip integration

- `src/components/work.tsx` `FilmStrip` and `Work` currently render `t.work.items`. New: `Work` fetches `/api/videos` on mount (client fetch), state `extraItems`; merged list = defaults + extra; rendering identical. On fetch failure → defaults only.
- Item ordering: defaults first, uploaded appended in upload order.

### Error handling

- API: 401 wrong/absent password, 400 missing fields/oversize, 500 blob failure (with descriptive message).
- Admin UI: shows error text per failure; success state clears the form.
- No validation of video codec — browser `<video>` and Vercel Blob serve as-is.

## Out of scope

- Editing/deleting the default 7 videos (name, category, poster) — only client-uploaded items are manageable via /admin
- Multi-user support, thumbnails other than first frame, video transcoding, storage quota UI
- Local disk persistence (Vercel-only blob design)

## Verification

- `npx tsc --noEmit`, `npx next build` clean
- Manual: /admin wrong password rejected; upload small test MP4 → appears at end of Work strip; survives reload; delete removes it
- Without BLOB_READ_WRITE_TOKEN the site and /admin still render (setup notice)
