# Maruthi Polytechnic College Website

Dedicated Astro 7 website for **Maruthi Polytechnic College** (Est. 1996, Maruthi Educational Trust), NH 79, Manivizhundhan South Post, Thalaivasal Taluk, Attur, Salem, Tamil Nadu 636121.

- **AICTE Permanent ID:** `1-429826871`
- **AICTE EOA 2026–27:** `Southern/1-46222542328/2026/EOA` (dated 16 March 2026)
- **DoTE College Code:** `508` (Affiliated to Directorate of Technical Education, Chennai)

## Development

```bash
npm install
npm run dev
npm run check
npm run build
```

## Design checks

Impeccable's skill is in `.claude/skills/impeccable` (from github.com/pbakaus/impeccable, Apache 2.0), so Claude Code picks it up in this repo. Its slop and quality checker runs without an agent:

```sh
npm run build
npx impeccable detect dist/
```

Vercel's Web Interface Guidelines are in `.claude/skills/web-design-guidelines` (from github.com/vercel-labs/agent-skills); ask Claude Code to review a file against them.

Known false alarms: hover contrast in the footer (its own hover colour wins), and the mobile menu divider and table wrapper "cramped padding" (the cells and links inside carry the padding).

## Architecture

Built with Astro 7, strict TypeScript, and plain CSS with design tokens (`src/styles/global.css`), using the `--c-poly` (`#1f5ea8`) accent within the Maruthi Institutions design system.

## Isolated Cloudflare preview

The existing `npm run build` continues to use Vercel. This separate preview
build uses Astro's Cloudflare adapter and the read-only central Content Desk
staging API. It does not configure a custom domain, production routing, or DNS.
The worker name is `maruthi-polytechnic-preview`. A Cloudflare-only service binding performs published API reads from the staging Content Desk Worker, while retaining its public origin for media links; the normal Vercel transport remains unchanged.

```bash
npm ci
npm run build:cloudflare-preview
npm run deploy:cloudflare-preview
```

Publish a record to the staging CMS, then reload News & Events, a story or
notice detail, leadership, or the news sitemap. Those routes render on demand;
they do not need a site rebuild. Existing static content and appearance stay
unchanged. The preview config uses the CMS **origin** only (without
`/api/v1`); the server reader appends its published-only paths. News and notices
are scoped to Polytechnic plus shared announcements; leadership also reads
the group trust. Records are never populated from draft or staff APIs.

The preview sets noindex/nofollow/noarchive in dynamic response headers,
static asset headers and page metadata, and writes a preview-only robots.txt.
Do not submit or link its sitemap for indexing. Use `npm run test:cms` to
exercise visibility, corrections, withdrawal, media and date-window filtering.
