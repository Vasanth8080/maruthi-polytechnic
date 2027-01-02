import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import responsiveImages from './src/integrations/responsive-images';

export default defineConfig({
  adapter: vercel(),
  site: 'https://www.maruthipolytechnic.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    responsiveImages(),
    sitemap(),
  ],
});
