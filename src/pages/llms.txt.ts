// A short overview of the site for AI agents, in the format proposed at https://llmstxt.org. Lists published posts only.
import type { APIRoute } from 'astro';
import { getPosts } from '../posts';
import { site, topics, topicKeys, url, words, type Lang } from '../site';

export const GET: APIRoute = async (context) => {
  const link = (lang: Lang, path: string) => new URL(url(lang, path), context.site).href;
  const list = async (lang: Lang, topic?: (typeof topicKeys)[number]) =>
    (await getPosts(lang, topic)).map(({ id, data }) => `- [${data.title}](${link(lang, `/blog/${id}/`)}): ${data.description}`);

  const sections: [string, string[]][] = [];
  for (const topic of topicKeys) sections.push([topics[topic].en.title, await list('en', topic)]);
  sections.push(['German versions', await list('de')]);
  sections.push([
    'More',
    [
      `- [${words.en.all}](${link('en', '/blog/')})`,
      `- [RSS](${link('en', '/rss.xml')}): new posts in English`,
      `- [RSS, German](${link('de', '/rss.xml')}): new posts in German`,
    ],
  ]);

  const text = [
    `# ${site.name}`,
    `> ${site.description.en}`,
    'In posts, copper text is Johannes’s and blue text is AI’s. In the HTML, Johannes’s parts are inside `<me>` tags.',
    ...sections.filter(([, lines]) => lines.length).map(([title, lines]) => `## ${title}\n\n${lines.join('\n')}`),
  ].join('\n\n');
  return new Response(`${text}\n`);
};
