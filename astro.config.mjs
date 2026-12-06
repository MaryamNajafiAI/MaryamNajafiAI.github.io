// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkBreaks from 'remark-breaks';

export default defineConfig({
  site: 'https://maryamnajafiai.github.io',
  integrations: [
    sitemap({
      filter: (page) => !/\/writing\/(fa|en)\/|\/thanks\/|\/404/.test(page),
    }),
  ],
  markdown: {
    remarkPlugins: [remarkBreaks],
  },
});
