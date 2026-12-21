import { existsSync, readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const CONFIG = "public/admin/config.yml";

// Field names the CMS may write, per collection: the keys of src/content.config.ts
// (and their nested keys), plus the Markdown body.
const SEO = ["seo", "title", "description", "image"];
const SCHEMA_KEYS = {
  projects: [
    ...SEO,
    "body",
    "name",
    "description",
    "downloads",
    "order",
    "thumbnail",
    "placeholder",
    "draft",
    "version",
    "downloadsPeriod",
    "stack",
    "license",
    "repo",
    "install",
    "preview",
    "previewAlt",
    "usage",
    "highlights",
  ],
  posts: [...SEO, "body", "date", "placeholder", "draft"],
};

// The `name:` values inside one collection's block of config.yml.
function fieldNames(config: string, collection: "projects" | "posts") {
  const start = config.indexOf(`- name: ${collection}`);
  expect(start, `collection ${collection} in ${CONFIG}`).toBeGreaterThan(-1);
  const next = config.indexOf("\n  - name: ", start + 1);
  const block = config.slice(start, next === -1 ? undefined : next);
  return [...block.matchAll(/name: (\w+)/g)]
    .map((m) => m[1])
    .filter((n) => n !== collection);
}

test("admin page loads the CMS", async ({ request }) => {
  const res = await request.get("/admin/index.html");
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toContain("https://unpkg.com/@sveltia/cms/dist/sveltia-cms.js");
  expect(body).toContain('<meta name="robots" content="noindex"');
});

test("CMS config points at real content", async ({ request }) => {
  const res = await request.get("/admin/config.yml");
  expect(res.status()).toBe(200);
  const config = await res.text();
  expect(config).toContain("repo: nameisramg/website");
  expect(config).toContain("branch: main");
  const paths = [...config.matchAll(/^\s*(?:file|folder): (\S+)/gm)].map(
    (m) => m[1],
  );
  expect(paths.length).toBeGreaterThanOrEqual(5);
  for (const path of paths) expect(existsSync(path), path).toBe(true);
});

test("CMS fields match the content schema", () => {
  const config = readFileSync(CONFIG, "utf8");
  for (const collection of ["projects", "posts"] as const) {
    const names = fieldNames(config, collection);
    expect(names.length).toBeGreaterThan(3);
    for (const name of names)
      expect(SCHEMA_KEYS[collection], `${collection}.${name}`).toContain(name);
  }
});
