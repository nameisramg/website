import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("header shows name, role and updated date", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Ram");
  await expect(page.locator("header")).toContainText("Software Developer");
  await expect(page.locator('header time[datetime="2026-12-07"]')).toHaveText(
    "7 December",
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
    "Software",
    "Writing",
    "Elsewhere",
  ]);
});

test("work rows", async ({ page }) => {
  const rows = page.locator('section[aria-labelledby="work-heading"] li');
  await expect(rows).toHaveCount(5);
  await expect(rows.first()).toContainText("Stripe");
  await expect(rows.first()).toContainText(
    "Staff Software Engineer, Ledger Core",
  );
  await expect(rows.first()).toContainText("2024 – Present");
  await expect(rows.nth(1)).toContainText("2022 – 2024");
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
  await expect(links.first()).toContainText("1.4M");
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

test("elsewhere links", async ({ page }) => {
  const section = page.locator('section[aria-labelledby="elsewhere-heading"]');
  await expect(section.getByRole("link", { name: /GitHub/ })).toHaveAttribute(
    "href",
    "https://github.com/ramdev",
  );
  await expect(section.getByRole("link", { name: /^X/ })).toHaveAttribute(
    "href",
    "https://x.com/ram_builds",
  );
  await expect(section.getByRole("link", { name: "Email" })).toHaveAttribute(
    "href",
    "mailto:ram@ram.dev",
  );
});

test("copy email", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const button = page.getByRole("button", { name: "Copy email address" });
  await button.click();
  await expect(button).toHaveAttribute("data-copied", "");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "ram@ram.dev",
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
  const company = await row.getByText("Stripe").boundingBox();
  const role = await row
    .getByText("Staff Software Engineer, Ledger Core")
    .boundingBox();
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
