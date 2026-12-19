import { expect, test } from "@playwright/test";

test.describe("tracekit page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/software/tracekit");
  });

  test("tracekit header and meta", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Tracekit",
    );
    await expect(page.getByText("v2.4.0")).toBeVisible();
    await expect(
      page.getByText("Zero-overhead OpenTelemetry spans for Node and Deno"),
    ).toBeVisible();
    await expect(page.locator("dd")).toHaveText([
      "1.4M / mo",
      "TypeScript · Rust",
      "MIT",
    ]);
  });

  test("github button", async ({ page }) => {
    await expect(
      page.getByRole("link", { name: "View on GitHub" }),
    ).toHaveAttribute("href", "https://github.com/ramdev/tracekit");
  });

  test("sections", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 2 })).toHaveText([
      "Overview",
      "Usage",
      "Design choices",
    ]);
    const choices = page.locator(
      'section[aria-labelledby="design-choices-heading"] li',
    );
    await expect(choices).toHaveCount(3);
    await expect(choices.first()).toContainText("Lock-free ring buffer");
  });

  test("copy install", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    const button = page.locator("#copy-install");
    await button.click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      "npm i tracekit",
    );
    await expect(button).toContainText("Copied");
    await page.waitForTimeout(1600);
    await expect(button).toContainText("npm i tracekit");
    await expect(button).not.toContainText("Copied");
  });

  test("next and all software", async ({ page }) => {
    const footer = page.locator("footer");
    await expect(footer.locator('a[href="/software/snapdiff"]')).toContainText(
      "Next: Snapdiff",
    );
    await expect(
      footer.getByRole("link", { name: "All software" }),
    ).toHaveAttribute("href", "/#software");
  });

  test("code follows theme", async ({ page }) => {
    const token = page.locator(".astro-code span[style]").first();
    const before = await token.evaluate((el) => getComputedStyle(el).color);
    await page.getByRole("button", { name: "Toggle color theme" }).click();
    const after = await token.evaluate((el) => getComputedStyle(el).color);
    expect(after).not.toBe(before);
  });

  test("mobile buttons full width", async ({ page }, testInfo) => {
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

test("sparse project hides empty parts", async ({ page }) => {
  await page.goto("/software/snapdiff");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Snapdiff");
  await expect(page.locator("dd")).toHaveText(["310K"]);
  await expect(page.getByRole("link", { name: "View on GitHub" })).toHaveCount(
    0,
  );
  await expect(page.getByRole("heading", { name: "Usage" })).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Design choices" }),
  ).toHaveCount(0);
  await expect(page.locator("[data-version]")).toHaveCount(0);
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

test("sparse project has no extra line under the title block", async ({
  page,
}) => {
  await page.goto("/software/snapdiff");
  const border = await page
    .locator("main > section")
    .first()
    .evaluate((el) => getComputedStyle(el).borderBottomWidth);
  expect(border).toBe("0px");
});
