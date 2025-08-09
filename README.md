# Lifestyle Automation — Frontend

A production-ready Vite + React + TypeScript app with Tailwind, Framer Motion animations, lucide-react icons, and Recharts. It includes the full page set and a modern, feminine-leaning UI theme.

## Install & run
```bash
# 1) Install deps
npm install

# 2) Configure environment
cp .env.example .env
# Edit VITE_API_BASE_URL as needed

# 3) Development
npm run dev

# 4) Production build
npm run build
npm run preview
```

## Structure
- `src/components` — UI kit (Button, Card, Input, etc.), layout (Sidebar, Topbar), and widgets
- `src/pages` — All pages: Landing, Auth, Dashboard, Automations (List, Library, Create, Detail), Scheduler, Game Solver, Integrations, Notifications, Profile, Admin
- `src/lib` — API client, types, theme helpers

## Backend integration
All data hooks are stubbed; wire to your Flask/REST endpoints using `src/lib/api.ts`. Use `VITE_API_BASE_URL` to point to your environment.

## Styling & Motion
- Tailwind for utility-first styling
- Framer Motion transitions for page and component interactions
- Glassmorphism + pastel gradient accents for a calm, premium look
