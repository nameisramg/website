import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import type { SchemaContext } from "astro:content";

// Optional SEO overrides for a page: title, description and share image.
const seo = ({ image }: SchemaContext) =>
  z
    .object({ title: z.string(), description: z.string(), image: image() })
    .partial()
    .optional();

// The Playwright build (TEST_FIXTURES) reads test-only data, so CMS edits to the real
// files can't break the tests.
const dataDir = process.env.TEST_FIXTURES ? "tests/fixtures" : "src/data";

// Site settings: one entry, id "site" (the top-level key in site.yaml).
const site = defineCollection({
  loader: file(`${dataDir}/site.yaml`),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    email: z.email(),
    // The home page's meta description and share text.
    description: z.string().optional(),
    // Shown in the header as "last updated".
    updated: z.coerce.date(),
    // Cloudflare Web Analytics site token: public by design (it is in every page's HTML).
    // Without one, no analytics script is added.
    analyticsToken: z.string().optional(),
  }),
});

const work = defineCollection({
  loader: file(`${dataDir}/work.yaml`),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    start: z.number().int(),
    // No end year means "Present".
    end: z.number().int().optional(),
    order: z.number().int(),
  }),
});

const links = defineCollection({
  loader: file(`${dataDir}/links.yaml`),
  schema: z.object({
    label: z.string(),
    handle: z.string(),
    url: z.url(),
    order: z.number().int(),
  }),
});

const projects = defineCollection({
  // The Playwright build sets TEST_FIXTURES to use test-only projects, so the project
  // pages stay tested while every real project is a draft.
  loader: glob({
    pattern: "*.md",
    base: process.env.TEST_FIXTURES
      ? "tests/fixtures/projects"
      : "src/content/projects",
  }),
  // The Markdown body is the project page's Overview.
  schema: ({ image }) =>
    z
      .object({
        seo: seo({ image }),
        name: z.string(),
        description: z.string(),
        // Display label, e.g. "1.4M".
        downloads: z.string(),
        order: z.number().int(),
        thumbnail: image().optional(),
        placeholder: z.boolean().default(false),
        // A draft gets no home row, page, share image or sitemap entry.
        draft: z.boolean().default(false),
        // Project page details; every one is optional and hidden when missing.
        version: z.string().optional(),
        // Shown after the downloads on the project page: "1.4M / mo".
        downloadsPeriod: z.string().optional(),
        stack: z.array(z.string()).default([]),
        license: z.string().optional(),
        repo: z.url().optional(),
        install: z.string().optional(),
        preview: image().optional(),
        previewAlt: z.string().optional(),
        usage: z
          .object({ code: z.string(), lang: z.string().default("ts") })
          .optional(),
        highlights: z
          .array(z.object({ title: z.string(), description: z.string() }))
          .default([]),
      })
      .refine((p) => !p.preview || !!p.previewAlt, {
        message: "previewAlt is required when preview is set",
        path: ["previewAlt"],
      }),
});

const posts = defineCollection({
  // The Playwright build reads test-only posts (TEST_FIXTURES), as for projects.
  loader: glob({
    pattern: "*.{md,mdx}",
    base: process.env.TEST_FIXTURES
      ? "tests/fixtures/posts"
      : "src/content/posts",
  }),
  schema: ({ image }) =>
    z.object({
      seo: seo({ image }),
      title: z.string(),
      date: z.coerce.date(),
      description: z.string(),
      placeholder: z.boolean().default(false),
      // Drafts are left out of the build and the home page (see src/lib/posts.ts).
      draft: z.boolean().default(false),
    }),
});

export const collections = { site, work, links, projects, posts };
