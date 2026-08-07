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
