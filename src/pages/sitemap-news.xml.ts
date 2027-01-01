import type { APIRoute } from 'astro';
import { getArticles, getNotices } from '../lib/content-api';
import { site } from '../data/site';
export const prerender = false;
const xml = (x: string) => x.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]!));
export const GET: APIRoute = async () => {
  const [news, notices] = await Promise.all([getArticles(), getNotices()]);
  const headers = { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'no-store' };
  if (news.status === 'unavailable' || notices.status === 'unavailable') return new Response('<?xml version="1.0" encoding="UTF-8"?><error>Temporarily unavailable</error>', { status: 503, headers: { ...headers, 'Retry-After': '60' } });
  const urls: { path: string; modified?: string }[] = [{ path: '/about/leadership/' }];
  if (news.status === 'ok') urls.push({ path: '/news/' }, ...news.value.filter(i=>i.distribution!=='shared').map(i => ({ path: `/news/${i.slug}/`, modified: i.updatedAt })));
  if (notices.status === 'ok') urls.push(...notices.value.filter(i=>i.distribution!=='shared').map(i => ({ path: `/news/notices/${i.slug}/`, modified: i.updatedAt })));
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.map(u => `<url><loc>${xml(new URL(u.path, site.url).href)}</loc>${u.modified ? `<lastmod>${xml(u.modified)}</lastmod>` : ''}</url>`).join('') + '</urlset>', { headers });
};
