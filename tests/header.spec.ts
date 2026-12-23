import { expect, test } from "@playwright/test";

// AC-6, EC-9
test("header image", async ({ page }) => {
  await page.goto("/software/snapdiff");
  const image = page.getByRole("img", { name: "Snapdiff on a phone" });
  await expect(image).toBeVisible();
  const order = await page
    .locator("main time, main img, main article")
    .evaluateAll((els) => els.map((el) => el.tagName));
  expect(order).toEqual(["TIME", "IMG", "ARTICLE"]);
  // The fixture is 400x860, like a phone screenshot.
  const box = (await image.boundingBox())!;
  expect(box.height).toBeLessThanOrEqual(513);
  expect(box.width / box.height).toBeCloseTo(400 / 860, 1);
  await expect(page.locator("main video")).toHaveCount(0);
});

// AC-7
for (const [name, path, cover] of [
  ["project", "/software/tracekit", true],
  ["post", "/writing/idempotent-queues", false],
] as const) {
  test(`${name} header video plays and pauses`, async ({ page }) => {
    await page.goto(path);
    const video = page.locator("main video");
    await expect(video).toHaveJSProperty("muted", true);
    await expect(video).toHaveJSProperty("loop", true);
    await expect(video).toHaveJSProperty("paused", false);
    expect(!!(await video.getAttribute("poster"))).toBe(cover);
    await page.getByRole("button", { name: "Pause video" }).click();
    await expect(video).toHaveJSProperty("paused", true);
    await page.getByRole("button", { name: "Play video" }).click();
    await expect(video).toHaveJSProperty("paused", false);
  });
}

// EC-7
test("header video stays still with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/software/tracekit");
  await expect(page.getByRole("button", { name: "Play video" })).toBeVisible();
  await expect(page.locator("main video")).toHaveJSProperty("paused", true);
});

// EC-8
test("no header media without a header", async ({ page }) => {
  for (const path of ["/software/pgwire", "/writing/schema-drift"]) {
    await page.goto(path);
    await expect(page.locator("main img, main video, main figure")).toHaveCount(
      0,
    );
  }
});
