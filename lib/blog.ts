import { cache } from "react";

export const SITE_URL = "https://www.blktaxservices.com";
export const BLOG_PAGE_SIZE = 10;

export type BlogAuthor = {
  name: string;
  avatarUrl?: string | null;
  jobTitle?: string | null;
};

export type PublicBlogSummary = {
  title: string;
  slug: string;
  category?: string | null;
  excerpt?: string | null;
  coverImageUrl?: string | null;
  readingMinutes?: number | null;
  publishedAt?: string | null;
  author?: BlogAuthor | null;
};

export type BlogSource = { title: string; url: string; note?: string | null };

export type BlogMedia = {
  kind?: "image" | "video" | string;
  url: string;
  thumbnailUrl?: string | null;
  title?: string | null;
  credit?: string | null;
  sourceUrl?: string | null;
};

export type PublicBlogDetail = PublicBlogSummary & {
  contentHtml: string;
  seoDescription?: string | null;
  coverImageCredit?: string | null;
  sources?: BlogSource[] | null;
  media?: BlogMedia[] | null;
};

export type BlogCategory = { name: string; count: number };

export type PostListResult = {
  posts: PublicBlogSummary[];
  total: number;
  page: number;
  limit: number;
  categories: BlogCategory[];
  /** true when the API could not be reached or returned an unexpected response */
  failed: boolean;
};

export type PostResult =
  | { state: "ok"; post: PublicBlogDetail; related: PublicBlogSummary[] }
  | { state: "notfound" }
  | { state: "error" };

const REQUEST_TIMEOUT_MS = 6000;

function apiBase(): string {
  return (process.env.BLOG_API_URL || process.env.NEXT_PUBLIC_APP_URL || "").replace(/\/+$/, "");
}

type ApiResponse = { ok: true; body: any } | { ok: false; status: number };

async function apiGet(path: string): Promise<ApiResponse> {
  const base = apiBase();
  if (!base) return { ok: false, status: 0 };
  try {
    const res = await fetch(`${base}${path}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!res.ok) return { ok: false, status: res.status };
    return { ok: true, body: await res.json() };
  } catch {
    return { ok: false, status: 0 };
  }
}

/** Only http(s) URLs are allowed through to src/href attributes. */
export function safeUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  try {
    const u = new URL(value);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : null;
  } catch {
    return null;
  }
}

function cleanSummary(raw: any): PublicBlogSummary | null {
  if (!raw || typeof raw.title !== "string" || typeof raw.slug !== "string") return null;
  return {
    ...raw,
    coverImageUrl: safeUrl(raw.coverImageUrl),
    author: raw.author ? { ...raw.author, avatarUrl: safeUrl(raw.author.avatarUrl) } : null,
  };
}

function cleanSummaries(list: unknown): PublicBlogSummary[] {
  if (!Array.isArray(list)) return [];
  return list.map(cleanSummary).filter((p): p is PublicBlogSummary => p !== null);
}

export async function getPublicPosts(
  opts: { category?: string; q?: string; page?: number; limit?: number } = {},
): Promise<PostListResult> {
  const page = Math.max(1, opts.page || 1);
  const limit = opts.limit || BLOG_PAGE_SIZE;
  const empty: PostListResult = { posts: [], total: 0, page, limit, categories: [], failed: true };

  const params = new URLSearchParams({ page: String(page), limit: String(limit) });
  if (opts.category) params.set("category", opts.category);
  if (opts.q) params.set("q", opts.q);

  const res = await apiGet(`/blog/public?${params.toString()}`);
  if (!res.ok) return empty;

  const data = res.body?.data ?? res.body;
  const rawList = Array.isArray(data) ? data : data?.results;
  if (!Array.isArray(rawList)) return empty;

  const rawCategories = data?.categories ?? res.body?.categories;
  const categories: BlogCategory[] = Array.isArray(rawCategories)
    ? rawCategories
        .filter((c: any) => c && typeof c.name === "string")
        .map((c: any) => ({ name: c.name, count: Number(c.count) || 0 }))
    : [];

  const posts = cleanSummaries(rawList);
  return {
    posts,
    total: Number(data?.total) || posts.length,
    page: Number(data?.page) || page,
    limit: Number(data?.limit) || limit,
    categories,
    failed: false,
  };
}

export const getPublicPost = cache(async (slug: string): Promise<PostResult> => {
  const res = await apiGet(`/blog/public/${encodeURIComponent(slug)}`);
  if (!res.ok) return res.status === 404 ? { state: "notfound" } : { state: "error" };

  const data = res.body?.data ?? res.body;
  const summary = cleanSummary(data);
  if (!summary || typeof data?.contentHtml !== "string") return { state: "error" };

  const post: PublicBlogDetail = {
    ...summary,
    contentHtml: data.contentHtml,
    seoDescription: data.seoDescription ?? null,
    coverImageCredit: data.coverImageCredit ?? null,
    sources: Array.isArray(data.sources) ? data.sources : [],
    media: Array.isArray(data.media) ? data.media : [],
  };
  return { state: "ok", post, related: cleanSummaries(data.related ?? res.body?.related).slice(0, 3) };
});

export function formatDate(value?: string | null): string {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export function initials(name?: string | null): string {
  return (name || "BLK")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export type VideoEmbed = { provider: "youtube" | "vimeo"; src: string };

/** Turns a YouTube/Vimeo link into a privacy-friendly embed URL. Anything else returns null. */
export function toVideoEmbed(rawUrl: string): VideoEmbed | null {
  let u: URL;
  try {
    u = new URL(rawUrl);
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^(www|m)\./, "");
  const ytId = /^[\w-]{11}$/;

  if (host === "youtu.be") {
    const id = u.pathname.split("/")[1];
    if (ytId.test(id || ""))
      return { provider: "youtube", src: `https://www.youtube-nocookie.com/embed/${id}` };
  }
  if (host === "youtube.com" || host === "youtube-nocookie.com") {
    const parts = u.pathname.split("/").filter(Boolean);
    const id = u.searchParams.get("v") || (["embed", "shorts", "live"].includes(parts[0]) ? parts[1] : "");
    if (ytId.test(id || ""))
      return { provider: "youtube", src: `https://www.youtube-nocookie.com/embed/${id}` };
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const id = u.pathname
      .split("/")
      .filter(Boolean)
      .find((p) => /^\d+$/.test(p));
    if (id) return { provider: "vimeo", src: `https://player.vimeo.com/video/${id}?dnt=1` };
  }
  return null;
}
