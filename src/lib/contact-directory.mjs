/** Public contact-directory reader. The API is authoritative only after cutover. */
const schema = {
  'group-general': ['group','phone'], 'group-admissions': ['group','phone'],
  'group-transport': ['group','phone'], 'group-management': ['group','phone'],
  'group-email': ['group','email'], 'school-office-1': ['school','phone'],
  'school-office-2': ['school','phone'], 'school-email': ['school','email'],
  'coe-email': ['college-of-education','email'], 'coe-admin-email': ['college-of-education','email'],
  'group-whatsapp': ['group','phone'], 'group-admissions-email': ['group','email'],
  'group-management-email': ['group','email'], 'group-transport-email': ['group','email'],
  'group-hostel-phone': ['group','phone'], 'group-hostel-email': ['group','email'],
  'group-careers-email': ['group','email'],
  'poly-office': ['polytechnic','phone'], 'poly-email': ['polytechnic','email'],
  'poly-admissions': ['polytechnic','phone'], 'poly-admissions-email': ['polytechnic','email'],
  'poly-placement-phone': ['polytechnic','phone'], 'poly-placement-email': ['polytechnic','email'],
  'coe-office': ['college-of-education','phone'], 'coe-admissions': ['college-of-education','phone'],
  'coe-admissions-email': ['college-of-education','email'], 'coe-placement-phone': ['college-of-education','phone'], 'coe-placement-email': ['college-of-education','email'],
  'school-admissions': ['school','phone'], 'school-admissions-email': ['school','email'],
  'hotel-office': ['hotel-management','phone'], 'hotel-email': ['hotel-management','email'],
  'hotel-admissions': ['hotel-management','phone'], 'hotel-admissions-email': ['hotel-management','email'],
  'hotel-placement-phone': ['hotel-management','phone'], 'hotel-placement-email': ['hotel-management','email'],
};
const phonePattern = /^\+91\d{10}$/;
const emailPattern = /^[A-Za-z0-9.!#$%&'*+/=?^_\x60{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?\.[A-Za-z]{2,}$/;
const fallbackText = {
  'group-general': '+91 98438 08104', 'group-whatsapp': '+91 98438 08104',
  'group-admissions': '+91 97511 33133', 'poly-admissions': '+91 97511 33133',
  'group-transport': '+91 96552 19493', 'group-email': 'maruthiedutrust1995@gmail.com',
};
export function parseDirectory(value) {
  if (!value || value.version !== 1 || value.ready !== true || !Array.isArray(value.items) || value.items.length > Object.keys(schema).length || !Array.isArray(value.retiredKeys) || value.retiredKeys.length > Object.keys(schema).length) throw new Error('Invalid contact directory');
  const items = {};
  const retired = new Set();
  for (const key of value.retiredKeys) {
    if (typeof key !== 'string' || !Object.hasOwn(schema,key) || retired.has(key)) throw new Error('Invalid retired contact key');
    retired.add(key);
  }
  for (const item of value.items) {
    if (!item || typeof item.key !== 'string' || !Object.hasOwn(schema, item.key) || Object.hasOwn(items, item.key) || retired.has(item.key)) throw new Error('Invalid contact key');
    const [institution, channel] = schema[item.key];
    if (item.institution !== institution || item.channel !== channel || typeof item.label !== 'string' || !item.label.trim() || item.label.length > 120 || typeof item.value !== 'string' || item.value.length > 254 || !(channel === 'phone' ? phonePattern : emailPattern).test(item.value)) throw new Error('Invalid contact record');
    items[item.key] = { channel, value: item.value };
  }
  // An absent optional override inherits a common line only until it is first
  // configured. A withdrawn override must never silently restore the hotline.
  for (const [key, source] of [['poly-admissions','group-admissions'], ['group-whatsapp','group-general']]) {
    if (!items[key] && !retired.has(key) && items[source]) items[key] = {...items[source], source};
  }
  return items;
}
export function formatValue(item) {
  return item.channel === 'phone' ? '+91 ' + item.value.slice(3,8) + ' ' + item.value.slice(8) : item.value;
}
export function linkValue(item, kind, message = '') {
  if (!item) return undefined;
  if (kind === 'whatsapp' && item.channel === 'phone') return 'https://wa.me/' + item.value.slice(1) + message;
  if (kind === 'phone' && item.channel === 'phone') return 'tel:' + item.value;
  if (kind === 'email' && item.channel === 'email') return 'mailto:' + encodeURIComponent(item.value).replace('%40','@');
  return undefined;
}
export function endpointFor(origin) {
  const base = new URL(origin);
  const local = ['localhost','127.0.0.1','[::1]'].includes(base.hostname);
  if ((base.protocol !== 'https:' && !(local && base.protocol === 'http:')) || base.username || base.password || base.search || base.hash || !['/',''].includes(base.pathname)) throw new Error('Invalid contact API origin');
  return new URL('/api/v1/contacts', base).href;
}
export async function readDirectory(endpoint, fetcher, storage, memory = new Map()) {
  const cacheKey = 'maruthi-public-contacts-v1:' + new URL(endpoint).origin;
  try {
    const response = await fetcher(endpoint, { credentials: 'omit', cache: 'no-store', redirect: 'error', headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(5000) });
    if (!response.ok) throw new Error('Contact directory unavailable');
    const raw = await response.json();
    const items = parseDirectory(raw);
    memory.set(cacheKey, items);
    // Successful empty/missing keys are withdrawals. Never restore a stale
    // record if cache write fails; remove first.
    try { storage?.removeItem(cacheKey); storage?.setItem(cacheKey, JSON.stringify(raw)); } catch {}
    return items;
  } catch {
    // In-memory success takes precedence over storage, even if storage is blocked.
    if (memory.has(cacheKey)) return memory.get(cacheKey);
    try {
      const items = parseDirectory(JSON.parse(storage?.getItem(cacheKey) ?? 'null'));
      memory.set(cacheKey, items);
      return items;
    } catch { return {}; }
  }
}
export function startContactDirectory(doc = document, win = window) {
  if (doc.documentElement.dataset.contactDirectory !== 'enabled') return;
  const memory = new Map();
  let storage;
  try { storage = win.localStorage; } catch {}
  let endpoint;
  try { endpoint = endpointFor(doc.documentElement.dataset.contactOrigin || ''); } catch {}
  const targets = [...doc.querySelectorAll('[data-contact-key]')].map(el => {
    const key = el.dataset.contactKey;
    const href = el instanceof win.HTMLAnchorElement ? el.getAttribute('href') || '' : '';
    const kind = el.dataset.contactUse || (href.startsWith('tel:') ? 'phone' : href.startsWith('mailto:') ? 'email' : href.startsWith('https://wa.me/') ? 'whatsapp' : 'text');
    const message = kind === 'whatsapp' && href ? new URL(href).search : '';
    const fallback = fallbackText[key] || '';
    const walker = doc.createTreeWalker(el, win.NodeFilter.SHOW_TEXT);
    const text = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (fallback && node.textContent.includes(fallback) && node.parentElement?.closest('[data-contact-key]') === el) text.push([node,node.textContent]);
    }
    return {el,key,kind,message,fallback,text};
  });
  const forms = [...doc.querySelectorAll('form[data-contact-form]')];
  const containers = [...doc.querySelectorAll('[data-contact-any]')];
  const apply = items => {
    for (const {el,key,kind,message,fallback,text} of targets) {
      const item = items[key];
      const link = linkValue(item, kind, message);
      const usable = Boolean(item && (kind === 'text' || link) && (el.dataset.contactWhen !== 'poly-admissions-not-shared' || items['poly-admissions']?.source !== 'group-admissions'));
      // The approved value is inserted only with textContent and a strictly
      // validated scheme; no HTML, remote labels or arbitrary URLs.
      for (const [node, original] of text) node.textContent = original.replaceAll(fallback, usable ? formatValue(item) : '');
      if (el.hasAttribute('data-contact-value')) el.textContent = usable ? formatValue(item) : '';
      if (el.hasAttribute('data-contact-caption')) el.textContent = usable ? (item.source === 'group-admissions' ? 'Shared admissions call line' : 'Polytechnic admissions call line') : '';
      if (el instanceof win.HTMLAnchorElement) {
        if (usable && link) el.setAttribute('href', link);
        else el.removeAttribute('href');
      }
      if (usable) { el.dataset.contactReady = 'true'; el.hidden = false; }
      else { delete el.dataset.contactReady; el.hidden = true; }
    }
    for (const el of containers) {
      const usable = el.dataset.contactAny.split(/\s+/).some(key => Boolean(items[key]));
      if (usable) { el.dataset.contactReady = 'true'; el.hidden = false; }
      else { delete el.dataset.contactReady; el.hidden = true; }
    }
    for (const form of forms) {
      const item = items[form.dataset.contactForm];
      const wa = item?.channel === 'phone' ? item.value.slice(1) : '';
      if (form.hasAttribute('data-enquiry')) form.dataset.whatsapp = wa;
      if (form.hasAttribute('data-ask')) form.dataset.wa = wa;
      for (const btn of form.querySelectorAll('button[type="submit"]')) btn.disabled = !wa;
      const notice = form.querySelector('[data-contact-unavailable]');
      if (notice) notice.hidden = Boolean(wa);
    }
  };
  // Hide links and disable forms before the first request, even during a slow
  // network connection. An approved cached snapshot is used only on failure.
  apply({});
  let pending = false;
  const refresh = async () => {
    if (pending) return;
    pending = true;
    try { apply(endpoint ? await readDirectory(endpoint, win.fetch.bind(win), storage, memory) : {}); }
    finally { pending = false; }
  };
  void refresh();
  win.setInterval(() => { if (!doc.hidden) void refresh(); }, 60_000);
  doc.addEventListener('visibilitychange', () => { if (!doc.hidden) void refresh(); });
}
