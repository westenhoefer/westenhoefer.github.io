import { getCollection, getEntry } from 'astro:content';
import type { Lang, Topic } from './site';

// Drafts show up in `npm run dev` and never in a normal build.
const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

// In German, only the posts that have a translation.
export async function getPosts(lang: Lang, topic?: Topic) {
  const originals = await getCollection(
    'blog',
    ({ data }) => (showDrafts || !data.draft) && (!topic || data.topic === topic),
  );
  const posts = await Promise.all(
    originals.map(async (original) => {
      const german = await getEntry('blogDe', original.id);
      const entry = lang === 'de' ? german : original;
      return entry && { id: original.id, entry, data: { ...original.data, ...entry.data }, translated: Boolean(german) };
    }),
  );
  return posts.filter((post) => post !== undefined).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
export type Post = Awaited<ReturnType<typeof getPosts>>[number];

export const formatDate = (date: Date, lang: Lang) =>
  date.toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
