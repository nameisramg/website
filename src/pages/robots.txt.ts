import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  if (!site)
    throw new Error(
      "Set `site` in astro.config.mjs: robots.txt links the sitemap",
    );
  const body = [
    "User-agent: *",
    "Allow: /",
    // The CMS lives here; it has nothing for search engines.
    "Disallow: /admin",
    "",
    `Sitemap: ${new URL("/sitemap-index.xml", site).href}`,
    "",
  ].join("\n");
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
