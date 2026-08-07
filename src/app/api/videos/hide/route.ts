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
  if (!video) {
    return NextResponse.json({ error: "missing video" }, { status: 400 });
  }
  if (typeof body?.hidden !== "boolean") {
    return NextResponse.json({ error: "missing hidden" }, { status: 400 });
  }
  const hidden = body.hidden;

  let list = await readHiddenDefaults();
  if (hidden && !list.includes(video)) list = [...list, video];
  if (!hidden) list = list.filter((v) => v !== video);
  await writeHiddenDefaults(list);
  return NextResponse.json({ ok: true, hidden: list });
}
