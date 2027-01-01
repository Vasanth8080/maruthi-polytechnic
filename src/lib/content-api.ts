/** Read-only, server-side connection to the central Maruthi published-content API.
 * Never fall back to local names or stories after the API is configured.
 */
import { readPublished } from './content-transport';

export type Scope = 'polytechnic' | 'group';
export type PublicationImage = { src: string; alt: string; caption?: string; isHero?: boolean };
export type PublicationSource = { label: string; publication?: string; publishedDate?: string; url?: string };
export type Article = {
  id: string; slug: string; institution: Scope; distribution?: 'single' | 'shared'; title: string; summary: string; body: string[];
  kind: string; publishedAt: string; updatedAt: string; eventDate?: string; venue?: string;
  images: PublicationImage[]; sources: PublicationSource[];
};
export type Person = { id: string; name: string; role: string; institution: Scope; qualification?: string; message: string[]; photo?: PublicationImage; activeFrom?: string; activeTo?: string; displayOrder?: number };
export type Notice = { distribution?: 'single' | 'shared'; id: string; slug: string; title: string; summary: string; body: string[]; publishedAt: string; updatedAt: string; startsAt?: string; endsAt?: string; attachments: { src: string; name: string; mimeType: string }[] };
type Result<T> = { status: 'ok'; value: T } | { status: 'disabled' | 'unavailable' | 'not-found' };
type RecordData = Record<string, unknown>;
export const PAGE_SIZE = 100;
const LIMIT = 10_000; // Bound memory and requests even if an upstream response is malformed.
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const roles = ['Chairman','Vice Chairman','Secretary','Joint Secretary','Treasurer','Joint Treasurer','Trustee','Correspondent','Principal','Head of Institute','Faculty','Management'];
const articleKinds = ['news','event','achievement','placement','announcement'];
export const validSlug = (value: unknown): value is string => typeof value === 'string' && value.length <= 200 && slugPattern.test(value);
function object(value: unknown): value is RecordData { return typeof value === 'object' && value !== null && !Array.isArray(value); }
function string(value: unknown, limit = 10000): value is string { return typeof value === 'string' && value.trim().length > 0 && value.length <= limit; }
const optionalString = (v: unknown, limit = 10000): string | undefined => string(v, limit) ? v : undefined;
const strings = (v: unknown): string[] => Array.isArray(v) ? v.filter((x): x is string => string(x, 25000)).slice(0, 100) : [];
function date(v: unknown): v is string {
  return string(v, 40) && /^\d{4}-\d{2}-\d{2}(?:T.*)?$/.test(v) && Number.isFinite(Date.parse(v));
}
function apiBase(): URL | undefined {
  const value = process.env.MARUTHI_CONTENT_API_URL?.trim();
  if (!value) return undefined;
  const base = new URL(value);
  const local = ['127.0.0.1', 'localhost', '[::1]'].includes(base.hostname);
  if ((base.protocol !== 'https:' && !(local && base.protocol === 'http:')) || base.username || base.password || base.search || base.hash || !['/', ''].includes(base.pathname)) throw new Error('Invalid published-content API origin');
  return base;
}
export const cmsConfigured = () => Boolean(process.env.MARUTHI_CONTENT_API_URL?.trim());
function httpsUrl(v: unknown): string | undefined {
  if (!string(v, 2000)) return undefined;
  try { const u = new URL(v); return (u.protocol === 'https:' || u.protocol === 'http:') && !u.username && !u.password ? u.href : undefined; } catch { return undefined; }
}
function mediaUrl(v: unknown): string | undefined {
  const url = httpsUrl(v);
  if (!url) return undefined;
  const u = new URL(url);
  const api = apiBase();
  return api && u.origin === api.origin && /^\/api\/v1\/media\/[A-Za-z0-9_-]+\/?$/.test(u.pathname) && !u.search && !u.hash ? u.href : undefined;
}
function image(v: unknown): PublicationImage | undefined {
  if (!object(v)) return undefined;
  const src = mediaUrl(v.src);
  if (!src || typeof v.alt !== 'string' || v.alt.length > 1000) return undefined;
  return { src, alt: v.alt, caption: optionalString(v.caption, 2000), isHero: v.isHero === true };
}
function published(v: unknown, scope: Scope, shared = false): v is RecordData {
  return object(v) && v.state === 'published' && v.verification === 'VERIFIED' && (v.institution === scope || (shared && v.institution === 'group' && v.distribution === 'shared')) && string(v.id, 200);
}
function article(v: unknown): Article | null {
  if (!published(v, 'polytechnic', true) || !validSlug(v.slug) || !string(v.title, 1000) || !string(v.summary, 10000) || !date(v.publishedAt) || !date(v.updatedAt) || !string(v.kind, 30) || !articleKinds.includes(v.kind)) return null;
  const sources = Array.isArray(v.sources) ? v.sources.flatMap((s) => object(s) && string(s.label, 1000) ? [{ label: s.label, publication: optionalString(s.publication, 500), publishedDate: date(s.publishedDate) ? s.publishedDate : undefined, url: httpsUrl(s.url) }] : []).slice(0, 30) : [];
  return { id: v.id as string, slug: v.slug, institution: 'polytechnic', distribution: v.institution === 'group' && v.distribution === 'shared' ? 'shared' : 'single', title: v.title, summary: v.summary, body: strings(v.body), kind: v.kind, publishedAt: v.publishedAt, updatedAt: v.updatedAt, eventDate: date(v.eventDate) ? v.eventDate : undefined, venue: optionalString(v.venue, 500), images: Array.isArray(v.images) ? v.images.map(image).filter((i): i is PublicationImage => Boolean(i)).slice(0, 20) : [], sources };
}
// Publication windows use calendar days in IST, not UTC midnight.
function todayIST(): string {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone:'Asia/Kolkata', year:'numeric', month:'2-digit', day:'2-digit' }).formatToParts(new Date());
  return ['year', 'month', 'day'].map(type => parts.find(p => p.type === type)?.value).join('-');
}
function person(v: unknown, scope: Scope): Person | null {
  if (!published(v, scope) || !string(v.name, 500) || !string(v.role, 100) || !roles.includes(v.role)) return null;
  if (v.activeFrom != null && !date(v.activeFrom) || v.activeTo != null && !date(v.activeTo)) return null;
  const today = todayIST();
  if ((date(v.activeFrom) && v.activeFrom.slice(0,10) > today) || (date(v.activeTo) && v.activeTo.slice(0,10) < today)) return null;
  return { id: v.id as string, name: v.name, role: v.role, institution: scope, qualification: optionalString(v.qualification, 500), message: strings(v.message), photo: image(v.photo), activeFrom: date(v.activeFrom) ? v.activeFrom : undefined, activeTo: date(v.activeTo) ? v.activeTo : undefined, displayOrder: typeof v.displayOrder === 'number' && Number.isFinite(v.displayOrder) ? v.displayOrder : undefined };
}
function notice(v: unknown): Notice | null {
  if (!published(v, 'polytechnic', true) || !validSlug(v.slug) || !string(v.title, 1000) || !string(v.summary, 10000) || !date(v.publishedAt) || !date(v.updatedAt) || (v.kind !== 'notice' && v.kind !== 'circular')) return null;
  const today = todayIST();
  if (v.startsAt != null && !date(v.startsAt) || v.endsAt != null && !date(v.endsAt)) return null;
  if ((date(v.startsAt) && v.startsAt.slice(0,10) > today) || (date(v.endsAt) && v.endsAt.slice(0,10) < today)) return null;
  const attachments = Array.isArray(v.attachments) ? v.attachments.flatMap(a => {
    if (!object(a) || !string(a.name, 500) || (typeof a.mimeType !== 'string' || !['application/pdf','image/jpeg','image/png','image/webp'].includes(a.mimeType))) return [];
    const src = mediaUrl(a.src);
    return src ? [{ src, name: a.name, mimeType: a.mimeType }] : [];
  }).slice(0, 20) : [];
  return { id: v.id as string, slug: v.slug, distribution: v.institution === 'group' && v.distribution === 'shared' ? 'shared' : 'single', title: v.title, summary: v.summary, body: strings(v.body), publishedAt: v.publishedAt, updatedAt: v.updatedAt, startsAt: date(v.startsAt) ? v.startsAt : undefined, endsAt: date(v.endsAt) ? v.endsAt : undefined, attachments };
}
async function request(path: string, params?: URLSearchParams): Promise<Result<RecordData>> {
  try {
    const base = apiBase();
    if (!base) return { status: 'disabled' };
    const url = new URL(path, base);
    if (params) url.search = params.toString();
    const response = await readPublished(url, { headers: { Accept: 'application/json' }, cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(5000) });
    if (response.status === 404) return { status: 'not-found' };
    if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) return { status: 'unavailable' };
    const parsed: unknown = await response.json();
    return object(parsed) ? { status: 'ok', value: parsed } : { status: 'unavailable' };
  } catch { return { status: 'unavailable' }; }
}
async function list<T>(resource: string, scope: Scope, decode: (value: unknown) => T | null): Promise<Result<T[]>> {
  const items: T[] = [];
  for (let offset = 0; offset < LIMIT; offset += PAGE_SIZE) {
    const response = await request('/api/v1/' + resource, new URLSearchParams({ institution: scope, ...(resource !== 'leadership' ? {includeShared:'1'} : {}), limit: String(PAGE_SIZE), offset: String(offset) }));
    if (response.status !== 'ok') return { status: response.status === 'disabled' ? 'disabled' : 'unavailable' };
    const page = response.value;
    if (!Array.isArray(page.items) || !Number.isInteger(page.total) || (page.total as number) < 0 || (page.total as number) > LIMIT || page.items.length > PAGE_SIZE || page.limit !== PAGE_SIZE || page.offset !== offset) return { status: 'unavailable' };
    try {
      items.push(...page.items.map(decode).filter((i): i is NonNullable<T> => i !== null));
    } catch { return { status: 'unavailable' }; }
    if (offset + page.items.length >= (page.total as number)) return { status: 'ok', value: items };
    if (page.items.length !== PAGE_SIZE) return { status: 'unavailable' };
  }
  return { status: 'unavailable' };
}
export const getArticles = () => list('articles', 'polytechnic', article);
export const getNotices = () => list('notices', 'polytechnic', notice);
export const getLeadership = (scope: Scope) => list('leadership', scope, value => person(value, scope));
export async function getArticle(slug: string): Promise<Result<Article>> {
  if (!validSlug(slug)) return { status: 'not-found' };
  const response = await request('/api/v1/articles/' + encodeURIComponent(slug), new URLSearchParams({ institution:'polytechnic', includeShared:'1' }));
  if (response.status !== 'ok') return response;
  try {
    const item = article(response.value.item);
    return item?.slug === slug ? { status: 'ok', value: item } : { status: 'not-found' };
  } catch { return { status: 'unavailable' }; }
}
export async function getNotice(slug: string): Promise<Result<Notice>> {
  if (!validSlug(slug)) return { status: 'not-found' };
  const response = await request('/api/v1/notices/' + encodeURIComponent(slug), new URLSearchParams({ institution:'polytechnic', includeShared:'1' }));
  if (response.status !== 'ok') return response;
  try {
    const item = notice(response.value.item);
    return item?.slug === slug ? { status: 'ok', value: item } : { status: 'not-found' };
  } catch { return { status: 'unavailable' }; }
}
export const formatDate = (value: string) => new Intl.DateTimeFormat('en-IN', { dateStyle: 'long', timeZone: 'Asia/Kolkata' }).format(new Date(value));
