import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

// Site settings: one entry, id "site" (the top-level key in site.yaml).
const site = defineCollection({
  loader: file("src/data/site.yaml"),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    email: z.email(),
    // Shown in the header as "last updated".
    updated: z.coerce.date(),
  }),
});

const work = defineCollection({
  loader: file("src/data/work.yaml"),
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
  loader: file("src/data/links.yaml"),
  schema: z.object({
    label: z.string(),
    handle: z.string(),
    url: z.url(),
    order: z.number().int(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "src/content/projects" }),
  // The Markdown body is the project page's Overview.
  schema: ({ image }) =>
    z
      .object({
        name: z.string(),
        description: z.string(),
        // Display label, e.g. "1.4M".
        downloads: z.string(),
        order: z.number().int(),
        thumbnail: image().optional(),
        placeholder: z.boolean().default(false),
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
  loader: glob({ pattern: "*.{md,mdx}", base: "src/content/posts" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    placeholder: z.boolean().default(false),
    // Drafts are left out of the build and the home page (see src/lib/posts.ts).
    draft: z.boolean().default(false),
  }),
});

export const collections = { site, work, links, projects, posts };
