# Design Engineer Portfolio

A dark, tactile Next.js App Router portfolio with interactive project previews,
case-study routes, reduced-motion-aware transitions, and Tailwind CSS 4.

The identity, project details, dates, email, roles, and outcomes are placeholders.
Replace them with accurate, verified information before publishing.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```text
src/
  app/
    work/[slug]/page.tsx       Static case-study route and metadata
    globals.css                Dark theme tokens and accessibility defaults
    layout.tsx                 Fonts, shared header, and motion preferences
    not-found.tsx              Accessible not-found page
    page.tsx                   Portfolio home
  components/
    sections/                  Header, hero, work, craft, and contact sections
    ui/                        Motion, status, email, and project-card primitives
  data/
    projects.ts                Typed site configuration and case-study content
```

## Personalize

- Update identity, contact email, links, location, and availability in
  `src/data/projects.ts`.
- Replace each project’s placeholder summary, role, dates, tools, case-study
  details, and outcomes in that same file. Add only outcomes you can verify.
- Add or remove project cards by editing the `PROJECTS` array. The case-study
  pages and metadata are generated from it.
- Update the experience and biography placeholders in
  `src/components/sections/CraftSection.tsx`.
- Adjust the color tokens in `src/app/globals.css`.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```
