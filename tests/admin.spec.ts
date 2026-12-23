import { existsSync, readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const CONFIG = "public/admin/config.yml";

// Field names the CMS may write, per collection: the keys of src/content.config.ts
// (and their nested keys), plus the Markdown body.
const SEO = ["seo", "title", "description", "image"];
const HEADER = ["header", "image", "video", "alt"];
const SCHEMA_KEYS = {
  projects: [
    ...SEO,
    ...HEADER,
    "body",
    "name",
    "description",
    "date",
    "link",
    "order",
    "thumbnail",
    "placeholder",
    "draft",
  ],
  posts: [...SEO, ...HEADER, "body", "date", "placeholder", "draft"],
};

// The `name:` values inside one collection's block of config.yml.
function fieldNames(config: string, collection: "projects" | "posts") {
  const start = config.indexOf(`- name: ${collection}`);
  expect(start, `collection ${collection} in ${CONFIG}`).toBeGreaterThan(-1);
  const next = config.indexOf("\n  - name: ", start + 1);
  const block = config.slice(start, next === -1 ? undefined : next);
  return [...block.matchAll(/\bname: (\w+)/g)]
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

// AC-1, AC-2: the project form asks only for what the article page shows.
test("project form has only the article fields", () => {
  const config = readFileSync(CONFIG, "utf8");
  expect(fieldNames(config, "projects")).toEqual([
    "name",
    "description",
    "date",
    "link",
    "order",
    "draft",
    "placeholder",
    "thumbnail",
    ...HEADER,
    ...SEO,
    "body",
  ]);
});

// AC-8: posts get the same header group as projects.
test("post form has the header fields", () => {
  const names = fieldNames(readFileSync(CONFIG, "utf8"), "posts");
  const at = names.indexOf("header");
  expect(names.slice(at, at + HEADER.length)).toEqual(HEADER);
});
