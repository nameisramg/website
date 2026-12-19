import { expect, test } from "@playwright/test";

const NEWEST = "/writing/idempotent-queues";

test.describe("newest post", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(NEWEST);
  });

  test("newest post header", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Idempotent queues without distributed locks",
    );
    await expect(
      page.getByText(
        "How to get exactly-once effects from at-least-once delivery without a lock service.",
      ),
    ).toBeVisible();
    await expect(page.locator('time[datetime="2026-11-12"]')).toHaveText(
      "12 November 2026",
    );
    await expect(page).toHaveTitle(
      "Idempotent queues without distributed locks — Ram",
    );
  });

  test("body content", async ({ page }) => {
    const article = page.locator("article");
    expect(await article.locator("h2").count()).toBeGreaterThanOrEqual(1);
    await expect(article.locator("blockquote")).toHaveCount(1);
    expect(await article.locator("ul").count()).toBeGreaterThanOrEqual(1);
    await expect(article.locator("pre.astro-code")).toHaveCount(1);
  });

  test("code follows theme", async ({ page }) => {
    const token = page.locator("pre.astro-code span[style]").first();
    const before = await token.evaluate((el) => getComputedStyle(el).color);
    await page.getByRole("button", { name: "Toggle color theme" }).click();
    const after = await token.evaluate((el) => getComputedStyle(el).color);
    expect(after).not.toBe(before);
  });

  test("newest footer", async ({ page }) => {
    const footer = page.locator("footer");
    await expect(footer.getByRole("link", { name: /^Newer:/ })).toHaveCount(0);
    await expect(footer.getByRole("link", { name: /^Older:/ })).toHaveAttribute(
      "href",
      "/writing/schema-drift",
    );
    await expect(
      footer.getByRole("link", { name: "All writing" }),
    ).toHaveAttribute("href", "/#writing");
  });

  test("mobile no overflow", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "mobile only");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("no console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.reload();
    expect(errors).toEqual([]);
  });
});

test("oldest footer", async ({ page }) => {
  await page.goto("/writing/vitess-migration");
  const footer = page.locator("footer");
  await expect(footer.getByRole("link", { name: /^Newer:/ })).toHaveAttribute(
    "href",
    "/writing/backpressure",
  );
  await expect(footer.getByRole("link", { name: /^Older:/ })).toHaveCount(0);
});

test("home writing links resolve", async ({ page }) => {
  await page.goto("/");
  const hrefs = await page
    .locator('section[aria-labelledby="writing-heading"] a')
    .evaluateAll((els) => els.map((el) => el.getAttribute("href")!));
  expect(hrefs.length).toBe(4);
  for (const href of hrefs) {
    const res = await page.request.get(href);
    expect(res.status(), href).toBe(200);
  }
});

// The test build reads tests/fixtures/posts, which has one drafted post (the newest).
test("drafted posts are hidden", async ({ page, request }) => {
  await page.goto("/");
  const writing = page.locator('section[aria-labelledby="writing-heading"]');
  await expect(writing).toBeVisible();
  await expect(writing).not.toContainText("Hidden Post");
  expect((await request.get("/writing/hidden-post")).status()).toBe(404);
  expect((await request.get("/og/writing/hidden-post.png")).status()).toBe(404);
  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  expect(sitemap).not.toContain("hidden-post");
  const rss = await (await request.get("/rss.xml")).text();
  expect(rss).not.toContain("hidden-post");
});
