import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getPublishedPosts, postPath } from "../lib/posts";

export const GET: APIRoute = async ({ site }) =>
  rss({
    title: "Luca Gobbi",
    description: "Notes on software and projects by Luca Gobbi.",
    site: site!,
    items: (await getPublishedPosts()).map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postPath(post),
      categories: post.data.tags,
    })),
  });
