import { expect, test } from "@playwright/test";

test.describe("tracekit page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/software/tracekit");
  });

  // AC-3
  test("project header", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Tracekit",
    );
    await expect(
      page.getByText("Zero-overhead OpenTelemetry spans for Node and Deno"),
    ).toBeVisible();
    await expect(page.locator('main time[datetime="2026-05-01"]')).toHaveText(
      "1 May 2026",
    );
    await expect(page).toHaveTitle("Tracekit — Ram");
  });

  // AC-3
  test("project article", async ({ page }) => {
    const article = page.locator("article.prose-post");
    await expect(article.locator("h2")).toHaveText(["How it works"]);
    await expect(article.locator("pre.astro-code")).toHaveCount(1);
  });

  // AC-2
  test("no project stats", async ({ page }) => {
    await expect(page.locator("dd, [data-version], #copy-install")).toHaveCount(
      0,
    );
    await expect(page.locator("main")).not.toContainText("1.4M");
  });

  // EC-1
  test("github link", async ({ page }) => {
    await expect(
      page.getByRole("link", { name: "View on GitHub" }),
    ).toHaveAttribute("href", "https://github.com/ramdev/tracekit");
  });

  test("next and all software", async ({ page }) => {
    const footer = page.locator("footer");
    await expect(footer.locator('a[href="/software/snapdiff"]')).toContainText(
      "Next: Snapdiff",
    );
    await expect(
      footer.getByRole("link", { name: "All pet projects" }),
    ).toHaveAttribute("href", "/#software");
  });

  test("code follows theme", async ({ page }) => {
    const token = page.locator(".astro-code span[style]").first();
    const before = await token.evaluate((el) => getComputedStyle(el).color);
    await page.getByRole("button", { name: "Toggle color theme" }).click();
    const after = await token.evaluate((el) => getComputedStyle(el).color);
    expect(after).not.toBe(before);
  });

  // EC-5: measured against the column, because a phone widens its viewport to fit.
  test("long inline code wraps inside the column", async ({ page }) => {
    const article = (await page.locator("article").boundingBox())!;
    const code = (await page.locator("article p code").boundingBox())!;
    expect(code.x + code.width).toBeLessThanOrEqual(
      article.x + article.width + 1,
    );
  });

  test("mobile button full width, no overflow", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "mobile only");
    const main = await page.locator("main").boundingBox();
    const button = await page
      .getByRole("link", { name: "View on GitHub" })
      .boundingBox();
    expect(button!.width).toBeGreaterThanOrEqual(main!.width - 1);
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

test("last project wraps to the first", async ({ page }) => {
  await page.goto("/software/cronlint");
  await expect(
    page.locator("footer").getByRole("link", { name: /^Next:/ }),
  ).toHaveAttribute("href", "/software/tracekit");
});

// EC-1, EC-4: other sites, including GitHub look-alikes, get the neutral label.
test("other links say Visit project", async ({ page }) => {
  for (const [slug, href] of [
    ["snapdiff", "https://snapdiff.example.com"],
    ["cronlint", "https://github.com.example.org/cronlint"],
  ]) {
    await page.goto(`/software/${slug}`);
    await expect(
      page.getByRole("link", { name: "Visit project" }),
      slug,
    ).toHaveAttribute("href", href);
    await expect(
      page.getByRole("link", { name: "View on GitHub" }),
      slug,
    ).toHaveCount(0);
  }
});

// EC-2
test("no button without a link", async ({ page }) => {
  await page.goto("/software/pgwire");
  await expect(page.locator("article.prose-post")).toHaveText(
    /A short article about Pgwire\./,
  );
  await expect(page.locator("main a")).toHaveCount(0);
});

test("home software links resolve", async ({ page }) => {
  await page.goto("/");
  const hrefs = await page
    .locator('section[aria-labelledby="software-heading"] a')
    .evaluateAll((els) => els.map((el) => el.getAttribute("href")!));
  expect(hrefs.length).toBe(4);
  for (const href of hrefs) {
    const res = await page.request.get(href);
    expect(res.status(), href).toBe(200);
  }
});
