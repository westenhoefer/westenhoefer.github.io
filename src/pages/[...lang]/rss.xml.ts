import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../../posts';
import { langPaths, site, topics, url, type Lang } from '../../site';

export const getStaticPaths = langPaths;

export async function GET(context: APIContext<{ lang: Lang }>) {
  const { lang } = context.props;
  const posts = await getPosts(lang);
  return rss({
    title: site.name,
    description: site.description[lang],
    site: new URL(url(lang), context.site),
    customData: `<language>${lang}</language>`,
    items: posts.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: url(lang, `/blog/${id}/`),
      categories: [topics[data.topic][lang].title],
    })),
  });
}
