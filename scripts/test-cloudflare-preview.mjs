import assert from 'node:assert/strict';
const preview = (process.env.PREVIEW_URL || 'https://maruthi-polytechnic-preview.maruthi-content-worker.workers.dev').replace(/\/$/, '');
const api = process.env.MARUTHI_CONTENT_API_URL || 'https://maruthi-content-desk-staging.maruthi-content-worker.workers.dev';
const read = async (url, status = 200) => {
  const response = await fetch(url, { cache: 'no-store', redirect:'error' });
  assert.equal(response.status, status, url);
  return response;
};
const previewPage = async (path, status = 200, type = 'text/html') => {
  const response = await read(preview + path, status);
  assert.match(response.headers.get('content-type') ?? '', new RegExp(type));
  assert.match(response.headers.get('x-robots-tag') ?? '', /noindex/i, path + ' noindex header');
  if (path.startsWith('/news/') || path === '/about/leadership/' || path === '/sitemap-news.xml') {
    assert.match(response.headers.get('cache-control') ?? '', /no-store/i);
  }
  const body = await response.text();
  if (type === 'text/html') assert.match(body, /<meta name="robots" content="noindex, nofollow, noarchive"/);
  return body;
};
const list = async (resource, institution, shared = false) => {
  const url = new URL('/api/v1/' + resource, api);
  url.searchParams.set('institution', institution);
  url.searchParams.set('limit', '100');
  if (shared) url.searchParams.set('includeShared', '1');
  const result = await (await read(url)).json();
  assert(Array.isArray(result.items));
  return result.items;
};
await previewPage('/');
const news = await previewPage('/news/');
const leadership = await previewPage('/about/leadership/');
const sitemap = await previewPage('/sitemap-news.xml', 200, 'application/xml');
const robots = await read(preview + '/robots.txt');
assert.match(await robots.text(), /Disallow: \//);
await previewPage('/news/fixture-not-a-real-story/', 404);
const [articles, notices, principals, trustees] = await Promise.all([
  list('articles','polytechnic',true), list('notices','polytechnic',true),
  list('leadership','polytechnic'), list('leadership','group'),
]);
if (!articles.length) assert.match(news,/No news items are currently published/);
if (!notices.length) assert.match(news,/No current notices/);
if (!principals.filter(v=>['Principal','Head of Institute'].includes(v.role)).length) assert.match(leadership,/No current college leadership record is published/);
if (!trustees.filter(v=>!['Principal','Head of Institute','Faculty'].includes(v.role)).length) assert.match(leadership,/No current Trust leadership record is published/);
async function mediaChecks(assets) {
  for (const asset of assets ?? []) {
    const url = new URL(asset.src);
    assert.equal(url.origin, new URL(api).origin);
    assert.match(url.pathname, /^\/api\/v1\/media\/[A-Za-z0-9_-]+\/?$/);
    const result = await fetch(url, { method:'HEAD', redirect:'error', cache:'no-store' });
    assert.equal(result.status, 200, url.href);
    assert.match(result.headers.get('content-type') ?? '', /^(?:application\/pdf|image\/(?:jpeg|png|webp))/);
  }
}
for (const item of articles) {
  assert(news.includes('/news/' + item.slug + '/'));
  await previewPage('/news/' + item.slug + '/');
  await mediaChecks(item.images);
  if (item.distribution === 'shared') assert(!sitemap.includes('/news/' + item.slug + '/'));
}
for (const item of notices) {
  assert(news.includes('/news/notices/' + item.slug + '/'));
  await previewPage('/news/notices/' + item.slug + '/');
  await mediaChecks(item.attachments);
  if (item.distribution === 'shared') assert(!sitemap.includes('/news/notices/' + item.slug + '/'));
}
console.log('Cloudflare routes, runtime CMS published-only lists, preview noindex and no-cache verified:', { articles:articles.length, notices:notices.length, principals:principals.length, trustees:trustees.length });
