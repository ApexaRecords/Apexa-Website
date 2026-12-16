// Content collections: the shape of every artist and project file.
// Astro checks each Markdown file against these schemas at build time,
// so a typo or a missing field fails the build instead of breaking the live site.
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// A labelled outbound link, e.g. { label: 'Bandcamp', url: 'https://...' }
const link = z.object({
  label: z.string(),
  url: z.url(),
});

// A track stored in the R2 media bucket. `src` is its path inside the bucket.
const track = z.object({
  title: z.string(),
  src: z.string().regex(/^[a-z0-9/_.-]+$/, 'Use lowercase, numbers, - _ . and / only'),
});

const artists = defineCollection({
  // Every .md file in src/content/artists is one artist. The file name becomes its id.
  loader: glob({ pattern: '**/*.md', base: './src/content/artists' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string().optional(), // e.g. "Producer", "Visual artist"
      photo: image().optional(), // a small image next to the .md file
      photoAlt: z.string().optional(),
      links: z.array(link).default([]),
      order: z.number().default(100), // lower shows first
      draft: z.boolean().default(false), // drafts show in dev, never in production
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(), // write it as 2026-12-07
      type: z.enum(['release', 'event', 'video', 'artwork', 'other']),
      artists: z.array(reference('artists')).default([]), // artist ids, checked to exist
      summary: z.string().max(200),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      links: z.array(link).default([]),
      tracks: z.array(track).default([]), // audio in R2, played on the project page
      draft: z.boolean().default(false),
    }),
});

export const collections = { artists, projects };