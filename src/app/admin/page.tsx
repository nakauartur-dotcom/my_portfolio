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

  const load = useCallback(() => {
    fetch("/api/videos")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.items) setItems(d.items);
        if (Array.isArray(d?.hidden)) setHidden(d.hidden);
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
    })
      .then(async (r) => {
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
      })
      .catch((err) => {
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
    const d = await res.json().catch(() => null);
    setHidden(
      Array.isArray(d?.hidden)
        ? d.hidden
        : isHidden
          ? hidden.filter((v) => v !== video)
          : [...hidden, video]
    );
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
          {status === "sending" ? "Uploading…" : "Upload video"}
        </button>
      </form>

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
                {item.category} · {item.duration}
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
