import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"posts">;

const dateFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export async function getPublishedPosts() {
  const posts = await getCollection("posts", ({ data }) => !data.draft);
  return posts.sort((a, b) =>
    b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id),
  );
}

export function postPath(post: Post) {
  return `/posts/${post.id}/`;
}

export function formatDate(date: Date) {
  return dateFormatter.format(date);
}

export function readingTime(post: Post) {
  const words = post.body?.match(/\S+/g)?.length ?? 0;
  return Math.max(1, Math.ceil(words / 225));
}

export function tagSlug(tag: string) {
  const slug = tag.normalize("NFC").toLowerCase().replace(/\s+/g, "-");
  return /^[\p{L}\p{N}-]+$/u.test(slug) ? slug : `~${Buffer.from(slug).toString("base64url")}`;
}

export function tagPath(tag: string) {
  return `/tags/${tagSlug(tag)}/`;
}
