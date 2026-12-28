import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { topicKeys } from './site';

const base = './src/content/blog';
// my-post.md, my-post/index.md, my-post.de.md and my-post/index.de.md all belong to the post "my-post"
const generateId = ({ entry }: { entry: string }) => entry.replace(/(\/index)?(\.de)?\.md$/, '');

const blog = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!**/*.de.md'], base, generateId }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    topic: z.enum(topicKeys),
    draft: z.boolean().default(false),
  }),
});

// Date, topic and draft come from the English post, so they can't differ.
const blogDe = defineCollection({
  loader: glob({ pattern: '**/*.de.md', base, generateId }),
  schema: z.strictObject({ title: z.string(), description: z.string() }),
});

export const collections = { blog, blogDe };
