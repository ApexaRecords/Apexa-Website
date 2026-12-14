// Small helpers so pages don't repeat the same filter-and-sort code.
import { getCollection } from 'astro:content';

// In `npm run dev` drafts are visible; in a production build they are left out.
const isPublished = ({ data }: { data: { draft: boolean } }) =>
  import.meta.env.DEV || !data.draft;

export async function getArtists() {
  const artists = await getCollection('artists', isPublished);
  return artists.sort(
    (a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name),
  );
}

export async function getProjects() {
  const projects = await getCollection('projects', isPublished);
  return projects.sort((a, b) => b.data.date.getTime() - a.data.date.getTime()); // newest first
}