/** Ordinary hosting (Vercel and local fixtures) reads the public API over HTTPS. */
export const readPublished = (url: URL, init: RequestInit) => fetch(url, init);
