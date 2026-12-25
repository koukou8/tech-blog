import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()),
    description: z.string(),
    featured: z.boolean().default(false),
    category: z.string().optional(),
    image: z.string().optional(),
    draft: z.boolean().default(false),
    journal: z
      .object({
        label: z.string().optional(),
        lead: z.string().optional(),
        breakAfter: z.array(z.string().min(1)).optional(),
        illustration: z.enum(['terminal', 'phone']).optional(),
        books: z
          .array(
            z.object({
              title: z.string(),
              src: z.string(),
              width: z.number().positive(),
              height: z.number().positive(),
            }),
          )
          .optional(),
      })
      .optional(),
  }),
});

export const collections = { blog };
