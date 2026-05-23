import type { CollectionEntry } from "astro:content";

export type BlogPost = CollectionEntry<"blog">;

export function isPublished(post: BlogPost) {
  return !post.data.draft;
}

export function sortByNewest(a: BlogPost, b: BlogPost) {
  return b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
}

export function slugFromPost(post: BlogPost) {
  return post.id.replace(/\.(md|mdx)$/i, "").replace(/\/index$/i, "");
}

export function postUrl(post: BlogPost) {
  return `/blog/${slugFromPost(post)}/`;
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(date);
}

export function readingTime(body: string) {
  const cjkChars = body.match(/[\u3400-\u9fff]/g)?.length ?? 0;
  const latinWords = body
    .replace(/[\u3400-\u9fff]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(latinWords / 220 + cjkChars / 350));
  return `${minutes} min read`;
}

export function normalizeTag(tag: string) {
  return tag.trim().toLowerCase().replace(/\s+/g, "-");
}

export function collectTags(posts: BlogPost[]) {
  const tags = new Map<string, { name: string; count: number }>();

  for (const post of posts) {
    for (const tag of post.data.tags) {
      const key = normalizeTag(tag);
      const existing = tags.get(key);
      tags.set(key, {
        name: existing?.name ?? tag,
        count: (existing?.count ?? 0) + 1
      });
    }
  }

  return Array.from(tags.entries())
    .map(([slug, tag]) => ({ slug, ...tag }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
