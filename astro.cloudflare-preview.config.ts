import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import responsiveImages from './src/integrations/responsive-images';
import { mkdirSync, writeFileSync, appendFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import type { AstroIntegration } from 'astro';
import vercel from './vercel.json';

function previewGuards(): AstroIntegration {
  return {
    name: 'maruthi-preview-guards',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const output = fileURLToPath(dir);
        const client = existsSync(resolve(output, 'client')) ? resolve(output, 'client') : output;
        mkdirSync(client, { recursive: true });
        // The existing public files and Vercel build remain untouched.
        appendFileSync(resolve(client, '_headers'), '/*\n  X-Robots-Tag: noindex, nofollow, noarchive\n');
        writeFileSync(resolve(client, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
        // Retain the current site's old-URL redirects on this isolated host.
        const redirects = vercel.redirects.map((r) =>
          `${r.source} ${r.destination} ${r.permanent ? 301 : 302}`).join('\n');
        writeFileSync(resolve(client, '_redirects'), redirects + '\n');
      },
    },
  };
}

/** Preview-only build. The existing astro.config.ts is still used by Vercel. */
export default defineConfig({
  adapter: cloudflare({
    imageService: 'passthrough',
    prerenderEnvironment: 'node',
    configPath: './wrangler.preview.jsonc',
  }),
  session: false, // Public reader has no sessions or KV requirements.
  site: 'https://www.maruthipolytechnic.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  vite: {
    define: { 'import.meta.env.MARUTHI_CLOUDFLARE_PREVIEW': 'true' },
    resolve: { alias: [{ find: './content-transport', replacement: fileURLToPath(new URL('./cloudflare/content-transport.ts', import.meta.url)) }] },
  },
  integrations: [responsiveImages(), sitemap(), previewGuards()],
});
