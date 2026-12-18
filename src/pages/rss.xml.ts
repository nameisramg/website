import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getEntry } from "astro:content";
import { getPublishedPosts } from "../lib/posts";

// Summaries of published posts (drafts left out), newest first.
export const GET: APIRoute = async (context) => {
  if (!context.site)
    throw new Error(
      "Set `site` in astro.config.mjs: the feed needs absolute links",
    );
  const site = await getEntry("site", "site");
  if (!site) throw new Error("src/data/site.yaml must define a `site:` entry");
  const { name, role } = site.data;

  const posts = await getPublishedPosts();
  return rss({
    title: `${name} — Writing`,
    description: `Writing by ${name}, ${role}.`,
    site: context.site,
    // Match the site's canonical URLs, which have no trailing slash.
    trailingSlash: false,
    items: posts.map(({ id, data }) => ({
      title: data.title,
      pubDate: data.date,
      description: data.description,
      link: `/writing/${id}`,
    })),
  });
};
