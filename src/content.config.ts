import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string().optional(),
      description: z.string(),
      pubDate: z.coerce.date(),
      category: z.enum([
        'Letters',
        'Memories',
        'Time & Distance',
        'Midnight Notes',
        'Ephemera',
      ]),
      tags: z.array(z.string()),
      author: z.object({
        name: z.string(),
        role: z.string(),
      }),
      coverImage: image(),
      coverAlt: z.string(),
      coverCaption: z.string().optional(),
      archiveCode: z.string(),
      featured: z.boolean().default(false),
      handwrittenNote: z.string().optional(),
      cardStyle: z
        .enum(['editorial', 'polaroid', 'torn', 'wrapped'])
        .default('editorial'),
    }),
});

export const collections = { journal };
