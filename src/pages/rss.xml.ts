import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { site } from "../data/site";
import { getPublishedPosts, postPath } from "../lib/posts";

export const GET: APIRoute = async ({ site: siteUrl }) =>
  rss({
    title: site.name,
    description: site.description,
    site: siteUrl!,
    items: (await getPublishedPosts()).map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postPath(post),
      categories: post.data.tags,
    })),
  });
