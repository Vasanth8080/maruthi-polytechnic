import { defineMiddleware } from 'astro:middleware';

/** Dynamic routes need a response header: Cloudflare's _headers only applies
 * to static assets. This is inert in ordinary Vercel builds. */
export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (import.meta.env.MARUTHI_CLOUDFLARE_PREVIEW !== true) return response;
  const headers = new Headers(response.headers);
  headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
});
