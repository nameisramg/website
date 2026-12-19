import type { APIRoute, GetStaticPaths } from "astro";
import { getEntry } from "astro:content";
import { renderOgImage } from "../../lib/og";
import { getPublishedPosts } from "../../lib/posts";
import { getPublishedProjects } from "../../lib/projects";

type Card = { title: string; description?: string };

// One share image per page: /og/index.png, /og/software/<id>.png, /og/writing/<id>.png.
// Drafts get none, since they're left out of getPublishedPosts() and getPublishedProjects().
export const getStaticPaths = (async () => {
  const site = await getEntry("site", "site");
  if (!site) throw new Error("src/data/site.yaml must define a `site:` entry");
  const { name, role, description } = site.data;

  const pages: { slug: string; card: Card }[] = [
    { slug: "index", card: { title: name, description: description ?? role } },
  ];
  for (const { id, data } of await getPublishedProjects()) {
    pages.push({
      slug: `software/${id}`,
      card: { title: data.name, description: data.description },
    });
  }
  for (const { id, data } of await getPublishedPosts()) {
    pages.push({
      slug: `writing/${id}`,
      card: { title: data.title, description: data.description },
    });
  }
  const footer = `${name} · ${role}`;
  return pages.map(({ slug, card }) => ({
    params: { slug },
    props: { ...card, footer },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOgImage(props as Card & { footer: string });
  return new Response(png as BodyInit, {
    headers: { "Content-Type": "image/png" },
  });
};
