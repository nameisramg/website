import { existsSync } from "node:fs";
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

const publicDir = process.env.TEST_FIXTURES
  ? "tests/fixtures/public"
  : "public";

// Optional image or silent looping video above the article; with both, the image is
// the video's cover. The CMS uploads videos to public/videos.
const header = ({ image }: SchemaContext) =>
  z
    .object({
      image: image().optional(),
      video: z
        .string()
        .regex(
          /^\/videos\/.+\.(mp4|webm)$/i,
          "video must be an MP4 or WebM file",
        )
        .refine((path) => existsSync(publicDir + decodeURI(path)), {
          message: "video file not found",
        })
        .optional(),
      alt: z.string().min(1),
    })
    .refine((h) => h.image || h.video, {
      message: "header needs an image or a video",
    })
    .optional();

const projects = defineCollection({
  // The Playwright build sets TEST_FIXTURES to use test-only projects, so the project
  // pages stay tested while every real project is a draft.
  loader: glob({
    pattern: "*.md",
    base: process.env.TEST_FIXTURES
      ? "tests/fixtures/projects"
      : "src/content/projects",
  }),
  // The Markdown body is the project page's article.
  schema: ({ image }) =>
    z.object({
      seo: seo({ image }),
      header: header({ image }),
      name: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      // GitHub or the live project; the page shows a button when it's set.
      link: z.url().optional(),
      order: z.number().int(),
      thumbnail: image().optional(),
      placeholder: z.boolean().default(false),
      // A draft gets no home row, page, share image or sitemap entry.
      draft: z.boolean().default(false),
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
      header: header({ image }),
      title: z.string(),
      date: z.coerce.date(),
      description: z.string(),
      placeholder: z.boolean().default(false),
      // Drafts are left out of the build and the home page (see src/lib/posts.ts).
      draft: z.boolean().default(false),
    }),
});

export const collections = { site, work, links, projects, posts };
