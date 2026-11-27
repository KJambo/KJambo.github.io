import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One folder per post per language: src/content/posts/<lang>/<key>/index.md
// Posts with the same `key` are translations of each other.
const posts = defineCollection({
  loader: glob({ pattern: '*/*/index.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    lang: z.enum(['en', 'ko']),
    key: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
