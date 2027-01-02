# DevSnippets Vault

A compact, desktop-first web application built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS** for saving, searching, filtering, viewing, copying, editing, and deleting reusable code snippets.

## Features

- **Home Dashboard (`/`):** Quick search, live snippet/tag counters, and a preview of the latest snippets.
- **All Snippets (`/items`):** Live search across title, description, language, tag, and code, plus tag filter chips (`All`, `hooks`, `utils`, `ui`, `api`), a 3-column responsive grid, and a modal to create new snippets.
- **Snippet Details (`/items/[id]`):** Breadcrumb navigation, metadata badges, one-click clipboard copy, inline editing, deletion, and a monospace code viewer.
- **About (`/about`):** Overview of vault capabilities and the tech stack.
- **Loading States:** Route-level skeleton loaders (`loading.tsx`) for `/`, `/items`, `/items/[id]`, and `/about`.

## Tech Stack

- **Framework:** Next.js (App Router, Server & Client Components, Route Handlers)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS
- **Icons:** `@phosphor-icons/react`
- **Persistence:** Neon Postgres via Drizzle ORM (`lib/db/schema.ts`, `lib/items-store.tsx`)

### Database connection

The API uses `SNIPPETS_POSTGRES_URL` (or `SNIPPETS_DATABASE_URL`) when set to a `postgresql://` connection string, falling back to the Neon integration's `DATABASE_URL`. To use your own Neon database, set one of those variables to its pooled connection string and run `lib/db/schema.sql` once in that database to create the `snippets` table.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/items` | List all snippets |
| `POST` | `/api/items` | Validate (`title`, `code` required) and create a snippet (`201 Created`) |
| `PUT` | `/api/items` | Update an existing snippet by `id` |
| `DELETE` | `/api/items` | Delete a snippet by `id` (`?id=` or JSON body) |
| `GET` | `/api/items/[id]` | Fetch a single snippet by `id` |

## Data Model

```ts
export interface SnippetItem {
  id: string;
  title: string;
  description?: string;
  code: string;
  language?: string;
  tag?: "hooks" | "utils" | "ui" | "api" | string;
  createdAt: string;
}
```

## Getting Started

```bash
npm install
npm run dev
```

Open [The LINK](https://cloud-code-phi.vercel.app/) in your browser.
