# Content Edits + Client Video Upload Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Apply content edits (email, About copy + stats, video renames) and add a password-protected admin page where the client uploads videos that appear on the Work strip.

**Architecture:** Content edits are plain translation/config changes. The upload feature is a small API layer (`/api/videos`) on top of Vercel Blob (video files, poster images, and a `videos.json` metadata document), a hidden `/admin` page that talks to it, and a client-side merge in `Work` that appends uploaded items to the default 7 videos. All storage code degrades gracefully when `BLOB_READ_WRITE_TOKEN` is absent.

**Tech Stack:** Next.js 16 (App Router, API routes), TypeScript, Tailwind v4, `@vercel/blob` SDK, React 19. No test framework in project вЂ” verification is `tsc`, `next build`, curl against the dev server, and browser checks.

## Global Constraints

- Contact email value: `bookmesanctuary@zohomail.eu` (exact string).
- Video title mapping (identical in `en` and `pl`, brand names are not translated):
  - IMG_1208 в†’ "The art of night work" / Commercial
  - IMG_0102 в†’ "Black Afgano" / Commercial
  - IMG_0107 в†’ "Black Afgano" / Commercial
  - IMG_0363 в†’ "For music band" / Music video
  - IMG_0554 в†’ "Marie Ceramics" / Commercial
  - IMG_0925 в†’ "For Cut & Punch" / Commercial
  - IMG_0979 в†’ "Elektroniczny Cybuch" / Commercial
- Durations, video paths, poster paths, spans, ratios unchanged.
- Admin page at `/admin`, password from env `ADMIN_PASSWORD`; no navigation link to it.
- Without `BLOB_READ_WRITE_TOKEN`: `/admin` shows a setup notice, Work strip shows only the 7 defaults, `/api/videos` GET returns empty items, POST/DELETE return 503.
- New dependency: `@vercel/blob` (free tier).
- Uploaded items render with `span: "wide"` and `ratio: "portrait"` so they satisfy `WorkItemData`.

---

### Task 1: Replace contact email

**Files:**
- Modify: `src/i18n/translations.ts` (two occurrences of `antonsokol1542@mail.ru`)
- Modify: `src/lib/site.ts`

**Interfaces:**
- Consumes: nothing.
- Produces: `t.book.email === "bookmesanctuary@zohomail.eu"` (en + pl); `CONTACT.email === "bookmesanctuary@zohomail.eu"`.

- [x] **Step 1: Replace in translations**

In `src/i18n/translations.ts`, replace both `email: "antonsokol1542@mail.ru",` lines (en `book` section ~line 195, pl `book` section) with:
```ts
email: "bookmesanctuary@zohomail.eu",
```

- [x] **Step 2: Replace in site config**

In `src/lib/site.ts`:
```ts
email: "bookmesanctuary@zohomail.eu",
```

- [x] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.
Run: `Select-String -Path "src\i18n\translations.ts","src\lib\site.ts" -Pattern "mail.ru"`
Expected: no matches.

- [x] **Step 4: Commit**

```bash
git add src/i18n/translations.ts src/lib/site.ts
git commit -m "feat: switch contact email to zohomail"
```

---

### Task 2: About copy + stats block

**Files:**
- Modify: `src/i18n/translations.ts` вЂ” `about.p1/p2/p3` (en + pl), add `about.stats` (en + pl), extend `About`-related types if needed
- Modify: `src/components/about.tsx`

**Interfaces:**
- Consumes: existing `RichText` type.
- Produces: `t.about.stats: { num: string; value: string; label: string }[]` (4 items per language, same keys in en and pl).

- [x] **Step 1: Replace EN About paragraphs**

In `src/i18n/translations.ts`, replace the EN `about.p1`, `p2`, `p3` arrays with:
```ts
p1: [
  {
    text: "6 years behind the camera taught me one thing вЂ” people remember feelings, not transitions.",
  },
] as RichText,
p2: [
  {
    text: "I'm Artur, a videographer based in GdaЕ„sk. From filming to editing and color grading, every project stays with one person from start to finish.",
  },
] as RichText,
p3: [
  {
    text: "I create commercial films with a cinematic approach, focusing on atmosphere, honest moments and timeless visuals.",
  },
] as RichText,
```

- [x] **Step 2: Add EN stats**

In the same EN `about` object, after `p3`:
```ts
stats: [
  { num: "01", value: "6+ years", label: "in video production" },
  { num: "02", value: "65+ projects", label: "completed" },
  { num: "03", value: "Based in GdaЕ„sk", label: "available across Poland" },
  { num: "04", value: "One person", label: "from concept to delivery" },
],
```

- [x] **Step 3: Replace PL About paragraphs**

Replace the PL `about.p1/p2/p3` arrays with:
```ts
p1: [
  {
    text: "6 lat za kamerД… nauczyЕ‚o mnie jednego вЂ” ludzie pamiД™tajД… uczucia, nie przejЕ›cia.",
  },
] as RichText,
p2: [
  {
    text: "Jestem Artur, wideograf z GdaЕ„ska. Od nagrania po montaЕј i korekcjД™ kolorГіw вЂ” kaЕјdy projekt prowadzД™ sam, od poczД…tku do koЕ„ca.",
  },
] as RichText,
p3: [
  {
    text: "TworzД™ filmy komercyjne w kinowym stylu, skupiajД…c siД™ na atmosferze, szczerych momentach i ponadczasowym obrazie.",
  },
] as RichText,
```

- [x] **Step 4: Add PL stats**

In the PL `about` object, after `p3`:
```ts
stats: [
  { num: "01", value: "6+ lat", label: "w produkcji wideo" },
  { num: "02", value: "65+ projektГіw", label: "zrealizowanych" },
  { num: "03", value: "GdaЕ„sk", label: "dostД™pnoЕ›Д‡ w caЕ‚ej Polsce" },
  { num: "04", value: "Jedna osoba", label: "od koncepcji do realizacji" },
],
```

- [x] **Step 5: Render stats in about.tsx**

In `src/components/about.tsx`, inside the left column (`md:col-span-5` div, after the last `<Reveal>` with `t.about.p3`), add:
```tsx
<Reveal delay={0.3}>
  <ul className="mt-10 flex flex-col md:mt-12">
    {t.about.stats.map((s) => (
      <li
        key={s.num}
        className="flex items-baseline justify-between gap-6 border-t border-cream/10 py-5 last:border-b md:py-6"
      >
        <span className="flex items-baseline gap-4 md:gap-5">
          <span className="font-sans text-[11px] tracking-[0.2em] text-sage">
            {s.num}
          </span>
          <span className="font-serif text-2xl leading-tight text-cream md:text-3xl">
            {s.value}
          </span>
        </span>
        <span className="text-right font-sans text-sm leading-relaxed text-mist md:text-base">
          {s.label}
        </span>
      </li>
    ))}
  </ul>
</Reveal>
```

- [x] **Step 6: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.
Open `http://localhost:3000/pl` in the browser (dev server is running): About section shows the four new paragraphs and the 01вЂ“04 stats grid below them; repeat for `/en`.

- [x] **Step 7: Commit**

```bash
git add src/i18n/translations.ts src/components/about.tsx
git commit -m "feat: replace about copy and add stats block"
```

---

### Task 3: Rename videos + fix categories

**Files:**
- Modify: `src/i18n/translations.ts` вЂ” `work.items` (en + pl)

**Interfaces:**
- Consumes: nothing.
- Produces: `t.work.items[i].title/category` per the Global Constraints table; poster/video/duration/span/ratio untouched.

- [x] **Step 1: Update EN items**

For the 7 EN `work.items` entries (in order IMG_1208, IMG_0102, IMG_0107, IMG_0363, IMG_0554, IMG_0925, IMG_0979) set title/category to:

| order | title | category |
|---|---|---|
| 1 | The art of night work | Commercial |
| 2 | Black Afgano | Commercial |
| 3 | Black Afgano | Commercial |
| 4 | For music band | Music video |
| 5 | Marie Ceramics | Commercial |
| 6 | For Cut & Punch | Commercial |
| 7 | Elektroniczny Cybuch | Commercial |

- [x] **Step 2: Update PL items**

Apply the exact same titles/categories to the 7 PL `work.items` entries (currently Polish titles like "Cicha piekarnia").

- [x] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.
Run: `Select-String -Path "src\i18n\translations.ts" -Pattern "Quiet bakery|Fields of silence|Golden hour|The last train|Salt air|Forest, still|City after rain|Cicha piekarnia|Pola ciszy|ZЕ‚ota godzina|Ostatni pociД…g|Morskie powietrze|Las, w bezruchu|Miasto po deszczu"`
Expected: no matches.

- [x] **Step 4: Commit**

```bash
git add src/i18n/translations.ts
git commit -m "feat: rename work videos to client project names"
```

---

### Task 4: Add @vercel/blob + videos library

**Files:**
- Modify: `package.json` (via `npm i`)
- Create: `src/lib/videos.ts`

**Interfaces:**
- Produces (all used by Tasks 5вЂ“7):
  - `export type UploadedVideo = { id: string; title: string; category: string; duration: string; video: string; poster: string; createdAt: string; span: "wide"; ratio: "portrait" }`
  - `export function blobConfigured(): boolean`
  - `export async function readUploadedVideos(): Promise<UploadedVideo[]>`
  - `export async function writeUploadedVideos(items: UploadedVideo[]): Promise<void>`
  - `export async function deleteBlobFiles(urls: string[]): Promise<void>`

- [x] **Step 1: Install dependency**

Run: `npm i @vercel/blob`

- [x] **Step 2: Create src/lib/videos.ts**

```ts
import { del, getDownloadUrl, put } from "@vercel/blob";

const STORE_KEY = "videos.json";

export type UploadedVideo = {
  id: string;
  title: string;
  category: string;
  duration: string;
  video: string;
  poster: string;
  createdAt: string;
  span: "wide";
  ratio: "portrait";
};

export function blobConfigured(): boolean {
  return !!process.env.BLOB_READ_WRITE_TOKEN;
}

let cache: { items: UploadedVideo[]; at: number } | null = null;
const TTL = 30_000;

export async function readUploadedVideos(): Promise<UploadedVideo[]> {
  if (!blobConfigured()) return [];
  if (cache && Date.now() - cache.at < TTL) return cache.items;
  try {
    const url = getDownloadUrl(STORE_KEY);
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return [];
    const items = (await res.json()) as UploadedVideo[];
    cache = { items, at: Date.now() };
    return items;
  } catch {
    return [];
  }
}

export async function writeUploadedVideos(items: UploadedVideo[]): Promise<void> {
  if (!blobConfigured()) throw new Error("blob not configured");
  await put(STORE_KEY, JSON.stringify(items), {
    access: "public",
    addRandomSuffix: false,
    contentType: "application/json",
  });
  cache = { items, at: Date.now() };
}

export async function deleteBlobFiles(urls: string[]): Promise<void> {
  if (!blobConfigured()) return;
  const files = urls.filter((u) => u.includes("blob.vercel-storage.com"));
  if (files.length) await del(files);
}
```

- [x] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.

- [x] **Step 4: Commit**

```bash
git add package.json package-lock.json src/lib/videos.ts
git commit -m "feat: add vercel blob videos library"
```

---

### Task 5: /api/videos + /api/admin/check routes

**Files:**
- Create: `src/app/api/videos/route.ts`
- Create: `src/app/api/admin/check/route.ts`

**Interfaces:**
- Consumes: `blobConfigured`, `readUploadedVideos`, `writeUploadedVideos`, `deleteBlobFiles`, `UploadedVideo` from `src/lib/videos.ts`.
- Produces (consumed by Tasks 6вЂ“7):
  - `GET /api/videos` в†’ `{ items: UploadedVideo[] }` (no auth вЂ” public data)
  - `GET /api/admin/check` (header `x-admin-password`) в†’ `{ ok: true }` (200) / 401 вЂ” used by the admin login gate (do NOT make GET /api/videos require auth, the Work strip needs it public)
  - `POST /api/videos` (multipart: `video`, `poster`, `title`, `category`, `duration`; header `x-admin-password`) в†’ `{ item: UploadedVideo }` (201) / 400 / 401 / 503
  - `DELETE /api/videos?id=<id>` (header `x-admin-password`) в†’ `{ ok: true }` (200) / 401 / 404 / 503

- [x] **Step 1: Create the route**

```ts
import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";
import {
  blobConfigured,
  deleteBlobFiles,
  readUploadedVideos,
  writeUploadedVideos,
  type UploadedVideo,
} from "@/lib/videos";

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

export async function GET() {
  const items = await readUploadedVideos();
  return NextResponse.json({ items });
}
```

- [x] **Step 1b: Create the admin check route**

Create `src/app/api/admin/check/route.ts`:

```ts
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  if (!process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "admin not configured" }, { status: 503 });
  }
  if (request.headers.get("x-admin-password") !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ ok: true });
}
```

export async function POST(request: NextRequest) {
  if (!configured()) {
    return NextResponse.json({ error: "storage or admin not configured" }, { status: 503 });
  }
  if (!authed(request)) return unauthorized();

  const form = await request.formData();
  const video = form.get("video");
  const poster = form.get("poster");
  const title = String(form.get("title") ?? "").trim();
  const category = String(form.get("category") ?? "").trim();
  const duration = String(form.get("duration") ?? "0:00").trim();
  if (!(video instanceof File) || !(poster instanceof File) || !title || !category) {
    return NextResponse.json({ error: "invalid payload" }, { status: 400 });
  }
  if (video.size > 200 * 1024 * 1024) {
    return NextResponse.json({ error: "video too large" }, { status: 400 });
  }

  const id = crypto.randomUUID();
  const prefix = `videos/${id}`;
  const videoUrl = await put(`${prefix}/video.mp4`, video, {
    access: "public",
    contentType: video.type || "video/mp4",
  });
  const posterUrl = await put(`${prefix}/poster.jpg`, poster, {
    access: "public",
    contentType: poster.type || "image/jpeg",
  });

  const item: UploadedVideo = {
    id,
    title,
    category,
    duration,
    video: videoUrl.url,
    poster: posterUrl.url,
    createdAt: new Date().toISOString(),
    span: "wide",
    ratio: "portrait",
  };

  const items = await readUploadedVideos();
  items.push(item);
  await writeUploadedVideos(items);

  return NextResponse.json({ item }, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  if (!configured()) {
    return NextResponse.json({ error: "storage or admin not configured" }, { status: 503 });
  }
  if (!authed(request)) return unauthorized();

  const id = request.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "missing id" }, { status: 400 });

  const items = await readUploadedVideos();
  const target = items.find((i) => i.id === id);
  if (!target) return NextResponse.json({ error: "not found" }, { status: 404 });

  await deleteBlobFiles([target.video, target.poster]);
  await writeUploadedVideos(items.filter((i) => i.id !== id));
  return NextResponse.json({ ok: true });
}
```

- [x] **Step 2: Local env for testing**

Add to `.env.local` (already gitignored):
```
ADMIN_PASSWORD=devtest123
```

- [x] **Step 3: Verify with curl**

Dev server on `http://localhost:3000` must be running. Run:

```powershell
$r1 = curl.exe -s http://localhost:3000/api/videos
$r1
```
Expected: `{"items":[]}` (blob token absent в†’ empty items).

```powershell
$r2 = curl.exe -s http://localhost:3000/api/admin/check -H "x-admin-password: wrong"
$r2
```
Expected: `{"error":"unauthorized"}` (401) вЂ” with `ADMIN_PASSWORD=devtest123` set in `.env.local`.

```powershell
$r3 = curl.exe -s http://localhost:3000/api/admin/check -H "x-admin-password: devtest123"
$r3
```
Expected: `{"ok":true}` (200).

- [x] **Step 4: Verify typecheck + build**

Run: `npx tsc --noEmit`; then `npx next build`
Expected: both clean (note: `next build` rebuilds the site вЂ” dev server keeps running).

- [x] **Step 5: Commit**

```bash
git add src/app/api/videos/route.ts src/app/api/admin/check/route.ts
git commit -m "feat: add videos api (list, upload, delete) and admin check"
```

---

### Task 6: /admin page

**Files:**
- Create: `src/app/admin/page.tsx` (client component; file can be `"use client"` at top)

**Interfaces:**
- Consumes: `GET/POST/DELETE /api/videos`; env `ADMIN_PASSWORD` (via API).
- Produces: interactive admin UI вЂ” password gate, upload form, list + delete.

- [x] **Step 1: Create the page**

```tsx
"use client";

import { useCallback, useEffect, useState } from "react";
import type { UploadedVideo } from "@/lib/videos";

type Status = "idle" | "sending" | "done";

export default function AdminPage() {
  const [authed, setAuthed] = useState(() => {
    if (typeof window === "undefined") return false;
    return sessionStorage.getItem("admin_ok") === "1";
  });
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Commercial");
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const [items, setItems] = useState<UploadedVideo[]>([]);

  const load = useCallback(() => {
    fetch("/api/videos")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.items) setItems(d.items);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (authed) load();
  }, [authed, load]);

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    fetch("/api/admin/check", {
      headers: { "x-admin-password": password },
    }).then(async (r) => {
      if (r.status === 401) {
        setAuthError(true);
        throw new Error("bad");
      }
      if (r.status === 503) {
        setAuthError(true);
        throw new Error("bad");
      }
      sessionStorage.setItem("admin_ok", "1");
      setAuthed(true);
    }).catch((err) => {
      if (err.message !== "bad") setAuthError(true);
    });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !title.trim() || status === "sending") return;
    setStatus("sending");
    setError("");
    try {
      const meta = await captureMeta(file);
      const fd = new FormData();
      fd.append("video", file);
      fd.append("poster", meta.poster, "poster.jpg");
      fd.append("title", title.trim());
      fd.append("category", category);
      fd.append("duration", meta.duration);
      const res = await fetch("/api/videos", {
        method: "POST",
        headers: { "x-admin-password": password },
        body: fd,
      });
      if (!res.ok) {
        const d = await res.json().catch(() => null);
        throw new Error(d?.error ?? "upload failed");
      }
      setTitle("");
      setFile(null);
      setStatus("done");
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "upload failed");
      setStatus("idle");
    }
  };

  const remove = async (id: string) => {
    const res = await fetch(`/api/videos?id=${id}`, {
      method: "DELETE",
      headers: { "x-admin-password": password },
    });
    if (res.ok) load();
  };

  if (!authed) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-night px-5">
        <form
          onSubmit={login}
          className="w-full max-w-sm border border-cream/15 bg-ember p-8"
        >
          <h1 className="font-serif text-3xl text-cream">Admin</h1>
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setAuthError(false);
            }}
            placeholder="Password"
            className="mt-6 w-full border-b border-cream/15 bg-transparent py-3 text-cream placeholder:text-mist/60 focus:border-sage focus:outline-none"
          />
          {authError && (
            <p className="mt-3 text-sm text-sage" role="alert">
              Wrong password
            </p>
          )}
          <button
            type="submit"
            className="mt-6 w-full bg-sage px-6 py-3 text-sm font-medium text-night transition-colors hover:bg-cream"
          >
            Enter
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[900px] px-5 py-16 md:px-8">
      <h1 className="font-serif text-4xl text-cream md:text-5xl">Admin</h1>

      <form onSubmit={submit} className="mt-10 flex flex-col gap-6 border border-cream/15 bg-ember p-6 md:p-8">
        <div className="flex flex-col gap-2">
          <label htmlFor="title" className="text-sm text-mist">
            Title
          </label>
          <input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full border-b border-cream/15 bg-transparent py-3 text-cream placeholder:text-mist/60 focus:border-sage focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="category" className="text-sm text-mist">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border-b border-cream/15 bg-night py-3 text-cream focus:border-sage focus:outline-none"
          >
            {["Wedding", "Event", "Commercial", "Music video", "Documentary", "Other"].map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="video" className="text-sm text-mist">
            Video (MP4, up to 150 MB)
          </label>
          <input
            id="video"
            type="file"
            accept="video/mp4"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="text-sm text-cream file:mr-4 file:border-0 file:bg-sage file:px-4 file:py-2 file:text-sm file:font-medium file:text-night"
          />
        </div>

        {error && (
          <p className="text-sm text-sage" role="alert">
            {error}
          </p>
        )}
        {status === "done" && (
          <p className="text-sm text-sage" role="status">
            Video uploaded
          </p>
        )}
        <button
          type="submit"
          disabled={status === "sending"}
          className="bg-sage px-8 py-3 text-base font-medium text-night transition-colors hover:bg-cream disabled:opacity-60"
        >
          {status === "sending" ? "UploadingвЂ¦" : "Upload video"}
        </button>
      </form>

      <h2 className="mt-12 font-serif text-2xl text-cream">Uploaded videos</h2>
      {items.length === 0 && (
        <p className="mt-4 text-sm text-mist">No uploaded videos yet.</p>
      )}
      <ul className="mt-4 flex flex-col border-t border-cream/15">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between gap-4 border-b border-cream/15 py-4"
          >
            <div className="min-w-0">
              <p className="truncate text-cream">{item.title}</p>
              <p className="mt-0.5 text-xs text-mist">
                {item.category} В· {item.duration}
              </p>
            </div>
            <button
              type="button"
              onClick={() => remove(item.id)}
              className="shrink-0 text-sm text-mist transition-colors hover:text-sage"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}

async function captureMeta(
  file: File
): Promise<{ poster: Blob; duration: string }> {
  const url = URL.createObjectURL(file);
  const video = document.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.preload = "metadata";
  video.src = url;
  await new Promise<void>((resolve, reject) => {
    video.onloadedmetadata = () => resolve();
    video.onerror = () => reject(new Error("could not read video"));
  });
  const duration = formatDuration(video.duration);
  video.currentTime = Math.min(0.1, (video.duration || 1) / 2);
  await new Promise<void>((resolve) => {
    video.onseeked = () => resolve();
  });
  const canvas = document.createElement("canvas");
  const w = 480;
  const h = Math.round(video.videoHeight * (w / Math.max(video.videoWidth, 1)));
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) ctx.drawImage(video, 0, 0, w, h);
  const poster = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("poster failed"))), "image/jpeg", 0.8);
  });
  URL.revokeObjectURL(url);
  return { poster, duration };
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}
```

- [x] **Step 2: Verify**

Open `http://localhost:3000/admin` in the browser:
- Wrong password в†’ "Wrong password" message.
- Correct password (`devtest123` from .env.local) в†’ upload form appears.
- Without a blob token the upload shows "storage or admin not configured".
Run: `npx tsc --noEmit` вЂ” no errors.

- [x] **Step 3: Commit**

```bash
git add src/app/admin/page.tsx
git commit -m "feat: add admin page for video uploads"
```

---

### Task 7: Work strip shows uploaded videos

**Files:**
- Modify: `src/components/work.tsx`

**Interfaces:**
- Consumes: `GET /api/videos` в†’ `{ items: UploadedVideo[] }`; `t.work.items` (defaults).
- Produces: `Work` renders defaults + uploaded items; uploaded items appended at the end.

- [x] **Step 1: Add fetch + merge in Work component**

In `src/components/work.tsx`, inside `export function Work()`, replace:

```tsx
export function Work() {
  const { t } = useLanguage();
  const [active, setActive] = useState<number | null>(null);
  const items = t.work.items;
```

with:

```tsx
export function Work() {
  const { t } = useLanguage();
  const [active, setActive] = useState<number | null>(null);
  const [extra, setExtra] = useState<WorkItem[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/videos")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled && d?.items) setExtra(d.items as WorkItem[]);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const items = [...t.work.items, ...extra];
```

`WorkItem` already equals `WorkItemData`; `UploadedVideo` satisfies it (span/ratio are literals "wide"/"portrait").

- [x] **Step 2: Verify**

Open `http://localhost:3000/pl` in the browser: the film strip still shows the 7 renamed videos and the "вЂ¦and that's a wrap." end card.
Run: `npx tsc --noEmit` вЂ” no errors.

- [x] **Step 3: Commit**

```bash
git add src/components/work.tsx
git commit -m "feat: append uploaded videos to work strip"
```

---

### Task 8: End-to-end verification

**Files:** none (verification only)

- [x] **Step 1: Typecheck + build**

Run: `npx tsc --noEmit`; then `npx next build`
Expected: both clean.

- [x] **Step 2: Grep checks**

Run:
```powershell
Select-String -Path "src\i18n\translations.ts","src\lib\site.ts" -Pattern "mail.ru"
```
Expected: no matches.

- [x] **Step 3: Regression on the live dev server**

Browser pass over `http://localhost:3000/en` and `/pl`:
- Header + footer logos identical; footer shows new email in contact column
- About: new copy + 01вЂ“04 stats (both languages)
- Work strip: 7 renamed titles; lightbox shows new names/categories
- `/admin`: password gate works
- Without `BLOB_READ_WRITE_TOKEN`: site works, admin upload shows setup error (expected)

- [x] **Step 4: Note for production**

Add `ADMIN_PASSWORD` and `BLOB_READ_WRITE_TOKEN` to Vercel env vars. The blob token is created in the Vercel dashboard (Storage в†’ Create Database в†’ Blob). Then `/admin` uploads go live.
