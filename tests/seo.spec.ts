import { existsSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

const SITE = "https://thenameisramg.in";
const PAGES = [
  { path: "/", canonical: `${SITE}/`, image: "/og/index.png", type: "website" },
  {
    path: "/software/tracekit",
    canonical: `${SITE}/software/tracekit`,
    image: "/og/software/tracekit.png",
    type: "website",
  },
  {
    path: "/writing/idempotent-queues",
    canonical: `${SITE}/writing/idempotent-queues`,
    image: "/og/writing/idempotent-queues.png",
    type: "article",
  },
];

const meta = (page: Page, attr: "property" | "name", key: string) =>
  page.locator(`meta[${attr}="${key}"]`).getAttribute("content");

test("head tags", async ({ page }) => {
  for (const p of PAGES) {
    await page.goto(p.path);
    await expect(page.locator('link[rel="canonical"]'), p.path).toHaveAttribute(
      "href",
      p.canonical,
    );
    expect(await meta(page, "property", "og:url"), p.path).toBe(p.canonical);
    expect(await meta(page, "property", "og:image"), p.path).toBe(
      `${SITE}${p.image}`,
    );
    expect(await meta(page, "property", "og:type"), p.path).toBe(p.type);
    expect(await meta(page, "property", "og:title"), p.path).toBe(
      await page.title(),
    );
    expect(await meta(page, "name", "twitter:card"), p.path).toBe(
      "summary_large_image",
    );
    // From the link with id "x" (tests/fixtures/links.yaml).
    expect(await meta(page, "name", "twitter:creator"), p.path).toBe(
      "@example",
    );
  }
});

// GitHub Pages serves /x from x.html with no redirect, but redirects /x to /x/ when the
// page is x/index.html. The preview server answers both, so check the built files.
test("pages are built as .html files", () => {
  for (const file of [
    "index.html",
    "software/tracekit.html",
    "writing/idempotent-queues.html",
  ]) {
    expect(existsSync(`dist-test/${file}`), file).toBe(true);
  }
});

test("canonical path serves directly", async ({ request }) => {
  for (const p of PAGES) {
    const res = await request.get(p.path, { maxRedirects: 0 });
    expect(res.status(), p.path).toBe(200);
  }
});

test("JSON-LD", async ({ page }) => {
  const read = async (path: string) => {
    await page.goto(path);
    const raw = await page
      .locator('script[type="application/ld+json"]')
      .textContent();
    return JSON.parse(raw!);
  };
  expect((await read("/"))["@type"]).toBe("Person");
  const project = await read("/software/tracekit");
  expect(project["@type"]).toBe("SoftwareSourceCode");
  expect(project.codeRepository).toBe("https://github.com/ramdev/tracekit");
  // Only a GitHub link is a code repository.
  expect((await read("/software/snapdiff")).codeRepository).toBeUndefined();
  const post = await read("/writing/idempotent-queues");
  expect(post["@type"]).toBe("BlogPosting");
  expect(post.datePublished).toBe("2026-11-12");
});

test("share images", async ({ request }) => {
  for (const p of PAGES) {
    const res = await request.get(p.image);
    expect(res.status(), p.image).toBe(200);
    expect(res.headers()["content-type"], p.image).toContain("image/png");
    const png = await res.body();
    // PNG IHDR: width and height are big-endian at bytes 16 and 20.
    expect(png.readUInt32BE(16), p.image).toBe(1200);
    expect(png.readUInt32BE(20), p.image).toBe(630);
  }
});

// GitHub Pages reads the custom domain from public/CNAME (copied to the site root).
test("custom domain file", async ({ request }) => {
  const res = await request.get("/CNAME");
  expect(res.status()).toBe(200);
  expect((await res.text()).trim()).toBe("thenameisramg.in");
});

// The Cloudflare beacon is only in the deployed build, so tests never count as visits.
test("no analytics in the test build", async ({ page }) => {
  for (const { path } of PAGES) {
    await page.goto(path);
    await expect(page.locator('script[src*="cloudflareinsights"]')).toHaveCount(
      0,
    );
  }
});

test("robots", async ({ request }) => {
  const body = await (await request.get("/robots.txt")).text();
  expect(body).toContain("Disallow: /admin");
  expect(body).toContain(`Sitemap: ${SITE}/sitemap-index.xml`);
});

test("feed links are slash-less", async ({ request }) => {
  const body = await (await request.get("/rss.xml")).text();
  expect(body).toContain(`<link>${SITE}/writing/idempotent-queues</link>`);
});
