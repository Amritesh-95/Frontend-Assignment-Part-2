# Workspace — Unified Operations Dashboard

A single, cohesive workspace unifying **Projects**, **Clients**, **Finance**, **Hiring**, and **Sales** under one shared design system, built for **Part 2: Five apps, one home**.

## Design Thinking

- **Why Red & Black?** The zinc-based dark theme with sharp red accents is a subtle nod to **Itachi Uchiha / the Akatsuki aesthetic**—dark, focused, and high-contrast without feeling cluttered. Beyond personal preference, the red-on-dark palette doubles as a functional signal: routine information stays calm in muted zinc tones, while overdue deliverables, urgent statuses, and primary actions immediately pop out.

## Highlights

- **Unified Navigation & Role-Based Views:** Switch seamlessly between **Admin** (full access across all 5 modules, Client Call Prep, and the Design System) and **Editor** (focused view limited to **Projects** and **Clients**, with route guards via `AdminRoute`).
- **Design System (`/design-system`):** Dedicated documentation page covering foundations (**Colours**, **Type Scale**, **Spacing**) and reusable primitives in `src/components/ui` (**Button**, **Badge**, **Input/Select**, **Avatar**, **Modal**, **Card/StatCard**, **Tabs**, **Alerts**, **Empty State**, and **Table**).
- **Dashboard Overview (`/`):** Live cross-module snapshot surfacing overdue deliverables, active work, overdue invoices, and open pipeline metrics.
- **Before the Client Call (`/client-call`):** Pulls a client's contact info, active projects, invoices, and sales deals onto a single screen—highlighting the **last thing the client said** at the top without scrolling, plus side-by-side **Waiting on Client** and **Waiting on Us** sections.
- **Inspect Urgent (Admin only):** Quick action in the Projects view that jumps directly to the first overdue or urgent deliverable.
- **SPA Routing Ready:** Includes `vercel.json` rewrite rules so refreshing on nested routes works cleanly on Vercel.

## Tech Stack

- **React** + **Vite**
- **Tailwind CSS** (zinc-based dark theme with red accents)
- **React Router** (`BrowserRouter`)

## Project Structure

```text
├── public/
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable design system primitives
│   │   └── Sidebar.jsx      # Role-aware navigation & Admin/Editor switcher
│   ├── data/
│   │   └── mockData.js      # Linked sample data across all 5 modules
│   ├── pages/
│   │   ├── Home.jsx         # Dashboard Overview
│   │   ├── ClientCall.jsx   # Before the client call view
│   │   ├── DesignSystem.jsx # Foundations & UI kit documentation
│   │   ├── Clients.jsx
│   │   ├── Finance.jsx
│   │   ├── Hiring.jsx
│   │   └── Sales.jsx
│   ├── projects/
│   │   └── Projects.jsx     # Projects module with Admin-only Inspect Urgent
│   ├── App.jsx              # Layout, BrowserRouter, and AdminRoute guards
│   ├── index.css            # Tailwind directives & global scrollbar rules
│   └── main.jsx
├── index.html
├── package.json
└── vercel.json              # SPA rewrite rule for Vercel
```


# Install dependencies
npm install

# Run locally
npm run dev

# Build for production
npm run build


## AI Usage

I used **Google Gemini** as a pair-programming and design collaborator throughout this build:

- **Architecture & Scaffolding:** Structuring the linked mock dataset across all five modules (`src/data/mockData.js`), role-based route guarding (`AdminRoute`), and the unified component architecture.
- **Design System:** Refining the `/design-system` page to document foundations (colours, type scale, spacing) alongside reusable primitives (`Button`, `Badge`, `Input/Select`, `Avatar`, `Modal`, `Card/StatCard`, `Tabs`, `Alerts`, `Empty State`, and `Table`).
- **Debugging & Polish:** Fixing the Admin-only **Inspect Urgent** lookup in `Projects.jsx` so it selects overdue/urgent items dynamically, hiding scrollbars globally via `src/index.css`, and configuring `vercel.json` for SPA route rewrites.
- **Documentation:** Drafting and organizing this `README.md`.

All code, layout decisions, role-switching behavior, and visual hierarchy were reviewed, tested locally, and verified across both Admin and Editor views before deployment.
