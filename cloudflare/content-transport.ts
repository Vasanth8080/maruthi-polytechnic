import { env } from 'cloudflare:workers';

const publicOrigin = 'https://maruthi-content-desk-staging.maruthi-content-worker.workers.dev';
const publicPath = /^\/api\/v1\/(?:articles|notices)(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)?\/?$|^\/api\/v1\/leadership\/?$/;

/** Cloudflare's same-account direct service binding avoids a public Worker
 * subrequest round trip. Only public published-content reads are allowed.
 * The original public origin is retained so generated media URLs stay valid. */
export function readPublished(url: URL, init: RequestInit): Promise<Response> {
  if (url.origin !== publicOrigin || !publicPath.test(url.pathname) || (init.method && init.method !== 'GET')) {
    throw new Error('Unsupported Content Desk public read');
  }
  const service = (env as unknown as { CONTENT_DESK: { fetch(request: Request): Promise<Response> } }).CONTENT_DESK;
  return service.fetch(new Request(url.href, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    redirect: 'manual',
    signal: init.signal,
  }));
}
