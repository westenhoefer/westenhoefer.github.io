import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.westenhoefer.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
  image: { layout: 'constrained' },
  markdown: { shikiConfig: { theme: 'github-dark' } },
});
