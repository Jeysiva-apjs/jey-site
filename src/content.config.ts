import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per movie in src/content/movies/
const movies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/movies' }),
  schema: z.object({
    title: z.string(),
    verdict: z.enum(['WATCH', 'SKIP']),
    genre: z.string().optional(),
    year: z.coerce.string().optional(),
    poster: z.string().optional(),          // e.g. /uploads/interstellar.jpg
    take: z.string().optional(),            // one-line opinion
    favourite: z.boolean().default(false),  // shows in the "All-time favourite" card
    rewatched: z.string().optional(),       // e.g. "7 times" (favourite only)
    date: z.coerce.date().optional(),       // newest first
  }),
});

// One Markdown file per perfume in src/content/perfumes/
const perfumes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/perfumes' }),
  schema: z.object({
    name: z.string(),
    brand: z.string().optional(),
    verdict: z.enum(['BUY', 'SKIP']),
    notes: z.string().optional(),
    bestFor: z.string().optional(),
    lasts: z.string().optional(),
    image: z.string().optional(),
    take: z.string().optional(),
    favourite: z.boolean().default(false),
    date: z.coerce.date().optional(),
  }),
});

export const collections = { movies, perfumes };
