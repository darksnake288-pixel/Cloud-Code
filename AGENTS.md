# AGENT.md — DevSnippets Vault

## Project Overview
DevSnippets Vault is a compact **Desktop Web Application** built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. It lets developers save, search, filter, view, copy, edit, and delete reusable code snippets or important links.

## Tech Stack & Constraints
- **Framework:** Next.js App Router (Server Components by default; Client Components only where interactivity is needed).
- **Language:** TypeScript (strict mode).
- **Styling:** Tailwind CSS.
- **Design System Authority:** If `DESIGN.md` exists in the repo, follow it strictly for colors, typography, spacing, radius, shadows, buttons, inputs, and cards. Do NOT invent unrequested gradients, marketing sections, auth flows, pricing pages, or dashboard charts.
- **Platform Scope:** Desktop-first web layout (1440px reference, centered container ~1200px, horizontal top navbar). Do NOT build mobile tab bars or native app shells.

## Routes & Pages
| Route | File | Purpose |
|---|---|---|
| `/` | `app/page.tsx` | Home: shared navbar, quick search, stat counters, latest 3 snippets. |
| `/items` | `app/items/page.tsx` | All snippets: search (`?q=`), tag chips (`All`, `hooks`, `utils`, `ui`, `api`), add modal/panel, 3-column grid, empty state. |
| `/items/[id]` | `app/items/[id]/page.tsx` | Dynamic details: breadcrumb, metadata/badges, Copy/Edit/Delete actions, monospace code viewer. |
| `/about` | `app/about/page.tsx` | Static overview of features and tech stack. |

Supporting files to add when relevant:
- `app/items/loading.tsx`
- `app/items/error.tsx`
- `app/not-found.tsx`

## API Endpoints (Route Handlers)
- `GET /api/items` — List snippets; supports `?q=` (search) and `?tag=` (filter).
- `POST /api/items` — Validate (`title`, `code` required) and create a snippet (`201 Created`).
- `GET /api/items/[id]` — Return one snippet or `404`.
- `PATCH /api/items/[id]` — Update fields of an existing snippet or `404`.
- `DELETE /api/items/[id]` — Delete a snippet or `404`.

## Data Model
```ts
export interface SnippetItem {
  id: string;
  title: string;
  description?: string;
  code: string;
  language: string;
  tag: "hooks" | "utils" | "ui" | "api" | string;
  createdAt: string;
}

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
