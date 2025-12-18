# Modern Admin Dashboard (Frontend UI Showcase)

Portfolio-ready **Admin Dashboard UI** built with a modern frontend stack.  
**No real backend** — everything uses static/mock data.

## Tech Stack
- **React + TypeScript** (Vite)
- **Tailwind CSS v4** + design tokens
- **shadcn/ui** components
- **Recharts** (charts)
- **Lucide** icons
- **Framer Motion** (page transitions)
- **TanStack Table** (data tables)

## Pages
- **Auth (UI only)**: `/login`
- **Dashboard**: `/app`
  - KPI cards + animated counters
  - Line + bar charts
  - Recent activity table
- **Management (UI only)**:
  - `/app/users` (table + search + modal add/edit)
  - `/app/products` (table + search + modal add/edit)
  - `/app/orders` (table + search)

## UX / UI Highlights
- **Light & Dark mode** toggle (via `next-themes`)
- **Responsive layout**: collapsible sidebar + mobile drawer
- **Command palette**: `Ctrl/Cmd + K`
- **Toasts** for actions (UI-only)
- **Empty states** + **skeleton-ready** patterns

## Getting Started
Install dependencies:

```bash
npm install
```

Run dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Project Structure (high level)
- `src/layouts/` – layout shells (sidebar/topbar)
- `src/pages/` – route pages
- `src/components/` – reusable UI building blocks
- `src/components/ui/` – shadcn/ui components
- `src/data/` – mock/static data models

## Notes
- This repo is intentionally **frontend-only** for showcasing UI/UX, structure, and component quality.
- Replace `src/data/mock.ts` with your API layer later if you want a real product.
