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
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      description: z.string(),
      // Display label, e.g. "1.4M".
      downloads: z.string(),
      order: z.number().int(),
      thumbnail: image().optional(),
      placeholder: z.boolean().default(false),
    }),
});

const posts = defineCollection({
  loader: glob({ pattern: "*.{md,mdx}", base: "src/content/posts" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { site, work, links, projects, posts };
