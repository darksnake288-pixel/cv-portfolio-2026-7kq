# Youssef Adel — Portfolio

A personal portfolio site for frontend engineer Youssef Adel. The site presents his profile, selected client and concept projects, technical skills, education, and contact links in a responsive, cyber-inspired interface.

## Highlights

- Profile and introduction with direct contact links
- Featured projects and technology tags
- Skills and education sections
- Downloadable CV
- Responsive navigation and reduced-motion support
- Portfolio profile and project content managed with `v0-cms`

## Tech stack

- Next.js 16 App Router and React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide icons
- `v0-cms` for editable profile and project content

## Development

Requires Node.js and pnpm.

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Content

The portfolio reads the profile and project entries from the `.v0-cms/` directory through the typed helpers in `lib/cms.ts`. Update those CMS entries to change the published portfolio content.

## Build

```bash
pnpm build
```
# Demo URL : [click](https://cv-portfolio-2026-7kq.vercel.app/)
