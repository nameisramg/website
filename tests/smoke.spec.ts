import { expect, test } from "@playwright/test";

test("home page renders without console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 1, name: "Ram" }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});

test("theme follows the system color scheme", async ({ page }, testInfo) => {
  await page.goto("/");
  const isDark = await page.evaluate(() =>
    document.documentElement.classList.contains("dark"),
  );
  expect(isDark).toBe(testInfo.project.name === "dark");
});
