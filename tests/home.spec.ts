import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("header shows name, role and updated date", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Ram");
  await expect(page.locator("header")).toContainText("Engineering Manager");
  await expect(page.locator('header time[datetime="2026-12-19"]')).toHaveText(
    "19 December",
  );
});

test("theme toggle flips and persists", async ({ page }) => {
  const html = page.locator("html");
  const toggle = page.getByRole("button", { name: "Toggle color theme" });
  const startDark = await html.evaluate((el) => el.classList.contains("dark"));

  await toggle.click();
  await expect(html).toHaveClass(startDark ? /^(?!.*\bdark\b)/ : /\bdark\b/);
  await expect(toggle).toHaveAttribute("aria-pressed", String(!startDark));

  await page.reload();
  const afterReload = await html.evaluate((el) =>
    el.classList.contains("dark"),
  );
  expect(afterReload).toBe(!startDark);

  await page.getByRole("button", { name: "Toggle color theme" }).click();
  const afterSecond = await html.evaluate((el) =>
    el.classList.contains("dark"),
  );
  expect(afterSecond).toBe(startDark);
});

test("sections in order", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 2 })).toHaveText([
    "Work",
    "Pet Projects",
    "Writing",
    "Elsewhere",
  ]);
});

test("work rows", async ({ page }) => {
  const rows = page.locator('section[aria-labelledby="work-heading"] li');
  await expect(rows).toHaveCount(7);
  await expect(rows.first()).toContainText("Saama Technologies");
  await expect(rows.first()).toContainText("Engineering Manager");
  await expect(rows.first()).toContainText("2026 – Present");
  await expect(rows.nth(1)).toContainText("Technical Architect & Lead");
  await expect(rows.nth(1)).toContainText("2023 – 2026");
  await expect(rows.last()).toContainText("Contus Interactive");
  await expect(rows.last()).toContainText("2014 – 2016");
});

test("software rows", async ({ page }) => {
  const links = page.locator('section[aria-labelledby="software-heading"] a');
  const hrefs = await links.evaluateAll((els) =>
    els.map((el) => el.getAttribute("href")),
  );
  expect(hrefs).toEqual([
    "/software/tracekit",
    "/software/snapdiff",
    "/software/pgwire",
    "/software/cronlint",
  ]);
  // AC-4: thumbnail, name and description, with nothing after them.
  await expect(links.first()).toHaveText(
    /Tracekit\s*Zero-overhead OpenTelemetry spans for Node and Deno\s*$/,
  );
});

// The test build reads tests/fixtures/projects, which has one drafted project.
test("drafted projects are hidden", async ({ page, request }) => {
  const software = page.locator('section[aria-labelledby="software-heading"]');
  await expect(software).not.toContainText("Hidden Project");
  expect((await request.get("/software/hidden-project")).status()).toBe(404);
  expect((await request.get("/og/software/hidden-project.png")).status()).toBe(
    404,
  );
  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  expect(sitemap).not.toContain("hidden-project");
});

test("writing rows newest first", async ({ page }) => {
  const links = page.locator('section[aria-labelledby="writing-heading"] a');
  const hrefs = await links.evaluateAll((els) =>
    els.map((el) => el.getAttribute("href")),
  );
  expect(hrefs).toEqual([
    "/writing/idempotent-queues",
    "/writing/schema-drift",
    "/writing/backpressure",
    "/writing/vitess-migration",
  ]);
  await expect(links.first()).toContainText("Nov 2026");
});

test("elsewhere shows the links in order, then the email", async ({ page }) => {
  const links = page.locator('section[aria-labelledby="elsewhere-heading"] a');
  const hrefs = await links.evaluateAll((els) =>
    els.map((el) => el.getAttribute("href")),
  );
  expect(hrefs).toEqual([
    "https://github.com/example",
    "https://x.com/example",
    "mailto:hello@thenameisramg.in",
  ]);
});

test("copy email", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const button = page.getByRole("button", { name: "Copy email address" });
  await button.click();
  await expect(button).toHaveAttribute("data-copied", "");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "hello@thenameisramg.in",
  );
});

test("copy email without clipboard API does not throw", async ({ page }) => {
  const errors: Error[] = [];
  page.on("pageerror", (err) => errors.push(err));
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: undefined,
      configurable: true,
    });
  });
  await page.getByRole("button", { name: "Copy email address" }).click();
  await page.waitForTimeout(100);
  expect(errors).toEqual([]);
});

test("mobile layout stacks and does not overflow", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "mobile only");
  const row = page
    .locator('section[aria-labelledby="work-heading"] li')
    .first();
  const company = await row.getByText("Saama Technologies").boundingBox();
  const role = await row.getByText("Engineering Manager").boundingBox();
  expect(role!.y).toBeGreaterThan(company!.y);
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
