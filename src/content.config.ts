import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    section: z.enum(['research', 'life', 'archive']),
    description: z.string().default(''),
    tags: z.array(z.string()).default([]),
    isPrivate: z.boolean().default(false),
    passwordHash: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
