// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const pages = ['/', '/resume/'];

/** @type {Record<string, string>} */
const redirects = Object.fromEntries(
  [
    '/work',
    '/works',
    '/works/knowledge-engine',
    '/works/colonial-delivery',
    '/works/sport-quant',
    '/works/recon',
    '/works/gelato-agentic-ops',
    '/about',
    '/blog',
    '/search',
  ].map((path) => [path, '/']),
);

export default defineConfig({
  site: 'https://tiennguyentt.github.io',
  base: '/',
  redirects,
  integrations: [sitemap({ filter: (page) => pages.includes(new URL(page).pathname) })],
});
