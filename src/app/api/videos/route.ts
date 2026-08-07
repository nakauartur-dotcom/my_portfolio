import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";
import {
  blobConfigured,
  deleteBlobFiles,
  readHiddenDefaults,
  readUploadedVideos,
  writeHiddenDefaults,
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
  const hidden = await readHiddenDefaults();
  return NextResponse.json({ items, hidden });
}

async function hideVideos(request: NextRequest) {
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

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) return hideVideos(request);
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
