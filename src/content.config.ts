import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['tech', 'living', 'appliance']),
    type: z.enum(['introduction', 'guide', 'how-to', 'deal']),
    publishedAt: z.coerce.date(),
    cover: z.string(),
    coverStyle: z.enum(['photo', 'logo']).default('photo'),
    coverAlt: z.string(),
    coverCredit: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
