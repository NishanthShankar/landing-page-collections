import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set `site` to the real deploy origin before production deploys.
// Sitemap and canonical URLs derive from it.
export default defineConfig({
  site: 'https://landing-pages.example.com',
  output: 'static',
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
});
