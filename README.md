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
