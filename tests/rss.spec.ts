import { expect, test } from "@playwright/test";

test("feed is valid RSS", async ({ request }) => {
  const res = await request.get("/rss.xml");
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("xml");
  const body = await res.text();
  expect(body).toContain('<rss version="2.0"');
  expect(body).toContain("<title>Ram — Writing</title>");
});

test("items", async ({ request }) => {
  const body = await (await request.get("/rss.xml")).text();
  const items = [...body.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(
    (m) => m[1],
  );
  expect(items).toHaveLength(4);
  expect(items[0]).toContain(
    "<title>Idempotent queues without distributed locks</title>",
  );
  expect(items[0]).toMatch(
    /<link>[^<]*\/writing\/idempotent-queues\/?<\/link>/,
  );
  expect(items[0]).toMatch(/<pubDate>[^<]*12 Nov 2026[^<]*<\/pubDate>/);
  for (const item of items) {
    expect(item).toMatch(/<link>https:\/\/[^<]+<\/link>/);
  }
});

test("autodiscovery", async ({ page }) => {
  for (const path of [
    "/",
    "/software/tracekit",
    "/writing/idempotent-queues",
  ]) {
    await page.goto(path);
    await expect(
      page.locator(
        'link[rel="alternate"][type="application/rss+xml"][href="/rss.xml"]',
      ),
      path,
    ).toHaveCount(1);
  }
});
