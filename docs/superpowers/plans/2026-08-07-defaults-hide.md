# Admin Control of Site Videos Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Let the client hide/restore any of the 7 built-in default videos and delete uploaded videos, all from the existing `/admin` page, with the Work strip reflecting the hidden state.

**Architecture:** The hidden set of default video paths persists in a Vercel Blob object `defaults-hidden.json` (`{ videos: string[] }`), read/written through new helpers in `src/lib/videos.ts`. The public `GET /api/videos` returns `{ items, hidden }`; a new admin-only `POST /api/videos/hide` toggles a path in the set. The admin page gets a "Site videos" section with Hide/Restore toggles; `Work` filters `t.work.items` by the hidden set. Without `BLOB_READ_WRITE_TOKEN` everything degrades gracefully (empty hidden set, 503 on toggle).

**Tech Stack:** Next.js 16 route handlers, `@vercel/blob` (already installed), React client components, Playwright for E2E.

## Global Constraints

- Design tokens only: night/ember/cream/mist/sage. Fonts: Bitter + Golos Text. No `font-mono` anywhere.
- Admin UI strings stay in English (existing admin page convention).
- Hidden set stores exact default video paths as in `translations.ts`: `/media/IMG_1208.MP4`, `/media/IMG_0102.MP4`, `/media/IMG_0107.MP4`, `/media/IMG_0363.MP4`, `/media/IMG_0554.MP4`, `/media/IMG_0925.MP4`, `/media/IMG_0979.MP4` (uppercase `.MP4` — byte-exact match required).
- `ADMIN_PASSWORD=devtest123` in `.env.local` (gitignored), `BLOB_READ_WRITE_TOKEN` absent locally — uploads/hide return 503 locally (expected).
- Commit directly to `main`. One commit per task, message given in the task.
- Only touch the files listed in each task.

---
### Task 1: Hidden-defaults blob helpers

**Files:**
- Modify: `src/lib/videos.ts`

**Interfaces:**
- Consumes: existing `blobConfigured()`, `getDownloadUrl`, `put` imports (already imported).
- Produces: `readHiddenDefaults(): Promise<string[]>` and `writeHiddenDefaults(videos: string[]): Promise<void>` — used by Task 2 (API), Task 3 (admin), Task 4 (Work).

- [ ] **Step 1: Add the helpers**

In `src/lib/videos.ts`, below `const STORE_KEY = "videos.json";` add:

```ts
const HIDDEN_KEY = "defaults-hidden.json";
```

Below the existing `writeUploadedVideos` function (keep `deleteBlobFiles` last), add:

```ts
let hiddenCache: { videos: string[]; at: number } | null = null;

export async function readHiddenDefaults(): Promise<string[]> {
  if (!blobConfigured()) return [];
  if (hiddenCache && Date.now() - hiddenCache.at < TTL) return hiddenCache.videos;
  try {
    const url = getDownloadUrl(HIDDEN_KEY);
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return [];
    const data = (await res.json()) as { videos?: unknown };
    const videos = Array.isArray(data.videos)
      ? data.videos.filter((v): v is string => typeof v === "string")
      : [];
    hiddenCache = { videos, at: Date.now() };
    return videos;
  } catch {
    return [];
  }
}

export async function writeHiddenDefaults(videos: string[]): Promise<void> {
  if (!blobConfigured()) throw new Error("blob not configured");
  await put(HIDDEN_KEY, JSON.stringify({ videos }), {
    access: "public",
    addRandomSuffix: false,
    contentType: "application/json",
  });
  hiddenCache = { videos, at: Date.now() };
}
```

(`TTL` is the existing `const TTL = 30_000;` at module scope.)

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit` — no errors expected.

- [ ] **Step 3: Commit**

```bash
git add src/lib/videos.ts
git commit -m "feat: add hidden defaults blob helpers"
```

### Task 2: API — expose hidden + toggle endpoint

**Files:**
- Create: `src/app/api/videos/hide/route.ts`
- Modify: `src/app/api/videos/route.ts` (imports + GET only)

**Interfaces:**
- Consumes: `readHiddenDefaults`, `writeHiddenDefaults` from Task 1.
- Produces: `GET /api/videos` → `{ items: UploadedVideo[], hidden: string[] }`; `POST /api/videos/hide` body `{ video: string, hidden: boolean }` → 200 `{ ok: true, hidden: string[] }`; errors: 503 (not configured), 401 (wrong password), 400 (missing/invalid body). Used by Task 3 (admin toggles) and Task 4 (Work filter).

- [ ] **Step 1: Add `readHiddenDefaults` import**

In the import from `@/lib/videos`, add `readHiddenDefaults` and `writeHiddenDefaults`:

```ts
import {
  blobConfigured,
  deleteBlobFiles,
  readHiddenDefaults,
  readUploadedVideos,
  writeHiddenDefaults,
  writeUploadedVideos,
  type UploadedVideo,
} from "@/lib/videos";
```

- [ ] **Step 2: Extend GET**

Replace the `GET` handler body:

```ts
export async function GET() {
  const items = await readUploadedVideos();
  const hidden = await readHiddenDefaults();
  return NextResponse.json({ items, hidden });
}
```

- [ ] **Step 3: Add dedicated hide route**

Create `src/app/api/videos/hide/route.ts` with the hide handler (dedicated route — matches the spec endpoint `POST /api/videos/hide`; the upload route stays form-data-only):

```ts
import { NextRequest, NextResponse } from "next/server";
import { blobConfigured, readHiddenDefaults, writeHiddenDefaults } from "@/lib/videos";

function unauthorized() {
  return NextResponse.json({ error: "unauthorized" }, { status: 401 });
}

function configured() {
  if (blobConfigured() && process.env.ADMIN_PASSWORD) return true;
  return false;
}

function authed(request: NextRequest) {
  return request.headers.get("x-admin-password") === process.env.ADMIN_PASSWORD;
}

export async function POST(request: NextRequest) {
  if (!configured()) {
    return NextResponse.json({ error: "storage or admin not configured" }, { status: 503 });
  }
  if (!authed(request)) return unauthorized();

  const body = await request.json().catch(() => null);
  const video = typeof body?.video === "string" ? body.video : "";
  const hidden = body?.hidden === true;
  if (!video) {
    return NextResponse.json({ error: "missing video" }, { status: 400 });
  }

  let list = await readHiddenDefaults();
  if (hidden && !list.includes(video)) list = [...list, video];
  if (!hidden) list = list.filter((v) => v !== video);
  await writeHiddenDefaults(list);
  return NextResponse.json({ ok: true, hidden: list });
}
```

No changes to `src/app/api/videos/route.ts` in this task (its POST stays upload-only; GET is extended in Step 2).

- [ ] **Step 4: Verify**

Run: `npx tsc --noEmit` — clean expected.
Then curl the dev server (running on port 3000):

```powershell
curl.exe -s http://localhost:3000/api/videos
```

Expected: `{"items":[],"hidden":[]}` (no blob token locally).

```powershell
curl.exe -s -X POST http://localhost:3000/api/videos/hide -H "content-type: application/json" -H "x-admin-password: devtest123" -d '{"video":"/media/IMG_1208.MP4","hidden":true}'
```

Expected: `{"error":"storage or admin not configured"}` with status 503 (no blob token — expected degradation).

```powershell
curl.exe -s -X POST http://localhost:3000/api/videos/hide -H "content-type: application/json" -H "x-admin-password: wrong" -d '{"video":"/media/IMG_1208.MP4","hidden":true}'
```

Expected: also 503 locally (the `configured()` check runs before auth — consistent with the existing POST/DELETE handlers; with a real token set, a wrong password yields 401 `{"error":"unauthorized"}`).

- [ ] **Step 5: Commit**

```bash
git add src/app/api/videos/route.ts
git commit -m "feat: add hide endpoint and hidden list to videos api"
```

### Task 3: Admin page — Site videos section

**Files:**
- Modify: `src/app/admin/page.tsx`

**Interfaces:**
- Consumes: `GET /api/videos` → `{ items, hidden }`; `POST /api/videos/hide` (header `x-admin-password`); Task 1/2 contracts.
- Produces: the "Site videos" section with working Hide/Restore toggles; `hidden: string[]` state updated in place.

- [ ] **Step 1: Add the defaults list + state**

Below `const [items, setItems] = useState<UploadedVideo[]>([]);` (line ~22) add:

```ts
const [hidden, setHidden] = useState<string[]>([]);
const [listError, setListError] = useState("");

const DEFAULT_VIDEOS = [
  { title: "The art of night work", video: "/media/IMG_1208.MP4" },
  { title: "Black Afgano", video: "/media/IMG_0102.MP4" },
  { title: "Black Afgano", video: "/media/IMG_0107.MP4" },
  { title: "For music band", video: "/media/IMG_0363.MP4" },
  { title: "Marie Ceramics", video: "/media/IMG_0554.MP4" },
  { title: "For Cut & Punch", video: "/media/IMG_0925.MP4" },
  { title: "Elektroniczny Cybuch", video: "/media/IMG_0979.MP4" },
];
```

Update `load` so it also captures `hidden`:

```ts
  const load = useCallback(() => {
    fetch("/api/videos")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.items) setItems(d.items);
        if (Array.isArray(d?.hidden)) setHidden(d.hidden);
      })
      .catch(() => {});
  }, []);
```

- [ ] **Step 2: Add the toggle handler**

Below `remove` (line ~97) add:

```ts
  const toggleHidden = async (video: string) => {
    const isHidden = hidden.includes(video);
    const res = await fetch("/api/videos/hide", {
      method: "POST",
      headers: {
        "x-admin-password": password,
        "content-type": "application/json",
      },
      body: JSON.stringify({ video, hidden: !isHidden }),
    });
    if (!res.ok) {
      const d = await res.json().catch(() => null);
      setListError(d?.error ?? "hide failed");
      return;
    }
    setListError("");
    setHidden(isHidden ? hidden.filter((v) => v !== video) : [...hidden, video]);
  };
```

- [ ] **Step 3: Render the Site videos section**

Between the upload `</form>` (line ~199) and the `<h2 className="mt-12 font-serif text-2xl text-cream">Uploaded videos</h2>` heading, insert:

```tsx
      <h2 className="mt-12 font-serif text-2xl text-cream">Site videos</h2>
      {listError && (
        <p className="mt-3 text-sm text-sage" role="alert">
          {listError}
        </p>
      )}
      <ul className="mt-4 flex flex-col border-t border-cream/15">
        {DEFAULT_VIDEOS.map((v) => {
          const isHidden = hidden.includes(v.video);
          return (
            <li
              key={v.video}
              className={`flex items-center justify-between gap-4 border-b border-cream/15 py-4 ${
                isHidden ? "opacity-40" : ""
              }`}
            >
              <div className="min-w-0">
                <p className="truncate text-cream">{v.title}</p>
                <p className="mt-0.5 text-xs text-mist">{v.video}</p>
              </div>
              <button
                type="button"
                onClick={() => toggleHidden(v.video)}
                className="shrink-0 text-sm text-mist transition-colors hover:text-sage"
              >
                {isHidden ? "Restore" : "Hide"}
              </button>
            </li>
          );
        })}
      </ul>
```

- [ ] **Step 4: Verify**

Run: `npx tsc --noEmit` — clean expected.
Browser check at `http://localhost:3000/admin` (password `devtest123`): the login still works, the form appears, "Site videos" lists all 7 defaults with Hide buttons, no console errors.

- [ ] **Step 5: Commit**

```bash
git add src/app/admin/page.tsx
git commit -m "feat: add site videos management to admin page"
```

### Task 4: Work strip filters hidden defaults

**Files:**
- Modify: `src/components/work.tsx` (only the `Work` component)

**Interfaces:**
- Consumes: `GET /api/videos` → `{ items, hidden }` (Task 2).
- Produces: `items` = defaults minus hidden + uploaded — the strip the user sees.

- [ ] **Step 1: Add hidden state and filter**

In `export function Work()`, add a state next to `extra`:

```ts
  const [hidden, setHidden] = useState<string[]>([]);
```

Extend the fetch `.then` so both pieces are captured:

```ts
      .then((d) => {
        if (!cancelled && d?.items) setExtra(d.items as WorkItem[]);
        if (!cancelled && Array.isArray(d?.hidden)) setHidden(d.hidden as string[]);
      })
```

Replace the `items` line:

```ts
  const items = [...t.work.items.filter((i) => !hidden.includes(i.video)), ...extra];
```

No other changes to `work.tsx`.

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit` — clean expected.
Browser check at `http://localhost:3000/en`: strip still shows all 7 defaults (no blob token → hidden empty), film counter shows `01 / 07`, no console errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/work.tsx
git commit -m "feat: filter hidden defaults from work strip"
```

### Task 5: End-to-end verification

**Files:** none (verification only)

- [ ] **Step 1: Typecheck + build**

Run: `npx tsc --noEmit`; then `npx next build`
Expected: both clean.

- [ ] **Step 2: Browser E2E with mocked API**

The real blob store is absent locally, so hide the storage boundary with Playwright route interception (verifies the real client code paths):

- Mock `GET /api/videos` → `{ items: [], hidden: ["/media/IMG_1208.MP4"] }`
- Open `http://localhost:3000/en`: "The art of night work" must NOT appear in the strip; the other 6 defaults must appear.
- Mock `GET /api/videos` → `{ items: [], hidden: [] }` (fresh page): all 7 appear.
- Admin: login `devtest123`; with `POST /api/videos/hide` mocked to `{ ok: true, hidden: [] }` and GET mocked to `{ items: [], hidden: ["/media/IMG_1208.MP4"] }`, click "Restore" on the first row — button flips to "Hide" and row loses the dimmed style.
- Without mocks: toggles show the 503 error text ("storage or admin not configured") in the Site videos section — expected degradation, no console errors.

- [ ] **Step 3: Production note**

`BLOB_READ_WRITE_TOKEN` and `ADMIN_PASSWORD` must be set in Vercel for hide/restore to work in production (already required for uploads).
