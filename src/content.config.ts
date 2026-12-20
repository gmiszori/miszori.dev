import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// The brand's project palette; each project picks one (see the style artifact)
const projectColors = [
  'blue',
  'orange',
  'violet',
  'teal',
  'green',
  'lime',
  'yellow',
  'pink',
  'indigo',
] as const;

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        // Overrides the short name taken from the domain, e.g. to keep its case
        name: z.string().optional(),
        date: z.coerce.date().optional(),
        desc: z.string().optional(),
        cover: image().optional(),
        coverLight: image().optional(),
        tags: z.array(z.string()).default([]),
        type: z.enum(['note', 'project']).default('note'),
        url: z.string().url().optional(),
        status: z.enum(['Live', 'Preview', 'In progress', 'Archived']).optional(),
        featured: z.boolean().default(false),
        // Position on the home page; projects without one come last
        order: z.number().int().optional(),
        color: z.enum(projectColors).optional(),
      })
      .refine((data) => data.type !== 'project' || data.color, {
        message: 'Every project needs a color from the brand palette',
        path: ['color'],
      }),
});

export const collections = { projects };
