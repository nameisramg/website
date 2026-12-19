import { getCollection } from "astro:content";

/** Published projects (drafts left out), by their order field. */
export async function getPublishedProjects() {
  const projects = await getCollection("projects", ({ data }) => !data.draft);
  return projects.sort((a, b) => a.data.order - b.data.order);
}
