import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const handbook = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/handbook' }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    readMinutes: z.number(),
    summary: z.string(),
    updatedAt: z.string(),
  }),
});

export const collections = { handbook };
