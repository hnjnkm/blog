import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { locales } from './lib/locales';
import { topics } from './lib/topics';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    coverTitle: z.string().trim().refine((value) => {
      const lines = value.split(/\r?\n/);
      return lines.length >= 2 && lines.length <= 3 && lines.every((line) => line.trim());
    }, 'Cover titles must have two or three non-empty lines.').optional(),
    coverEmphasis: z.array(z.number().int().min(1).max(3)).default([1]),
    author: z.string().trim().min(1).default("Jude"),
    locale: z.enum(locales).default("ko"),
    translationKey: z.string().optional(),
    description: z.string(),
    cardSummary: z.string().trim().min(1).max(120),
    topic: z.enum(Object.keys(topics) as [keyof typeof topics, ...(keyof typeof topics)[]]),
    category: z.enum(['tech', 'living', 'appliance']),
    type: z.enum(['introduction', 'guide', 'how-to', 'deal']),
    publishedAt: z.coerce.date(),
    cover: z.string(),
    shareImage: z.string().optional(),
    coverStyle: z.enum(['photo', 'logo', 'blueprint', 'cloud', 'keyring', 'color-card']).default('photo'),
    coverAlt: z.string(),
    coverCaption: z.string().optional(),
    coverCredit: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
