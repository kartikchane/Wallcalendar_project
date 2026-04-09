# Wall Calendar — Interactive React Component

A polished, interactive wall calendar built with **React 18 + Vite + Tailwind CSS**.

---

## Features

| Feature | Details |
|---|---|
| **Wall calendar aesthetic** | Hero image at top with per-month gradient + spiral binding detail. Geometric triangle overlay mirrors the reference image. |
| **Day range selector** | Click once → start. Click again → end. Hover preview highlights in-between days. Reversed selection handled automatically. |
| **Notes** | Tied to selected date range. Persists via `localStorage`. `Ctrl+Enter` to save quickly. |
| **Page flip animation** | CSS `rotateX` animation fires on every month navigation — hero and grid both flip. |
| **Holiday markers** | 13 Indian + international holidays shown with a red dot; hover to see the name. |
| **12 month themes** | Each month has its own gradient palette — hero, accent colour, and range tint all update automatically. |
| **Responsive** | Desktop → side-by-side layout. Mobile (≤700 px) → stacked vertically. |

---

## Project Structure

```
wall-calendar/
├── index.html                  ← Vite entry HTML
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx                ← ReactDOM.createRoot
    ├── App.jsx
    ├── styles/
    │   └── globals.css         ← Tailwind + flip animation + responsive
    ├── utils/
    │   └── calendarData.js     ← Constants, month themes, pure helpers
    ├── hooks/
    │   ├── useDateRange.js     ← Start / end / hover selection logic
    │   └── useNotes.js         ← CRUD + localStorage persistence
    └── components/
        ├── WallCalendar.jsx    ← Main orchestrator
        ├── HeroImage.jsx       ← SVG mountain illustration (dynamic theme)
        ├── CalendarGrid.jsx    ← Day-cell grid (pure presentational)
        └── NotesPanel.jsx      ← Notes textarea + saved list
```

---

## Getting Started

### Prerequisites

- **Node.js ≥ 18**
- **npm ≥ 9** (or pnpm / yarn)

### Run locally

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Production build

```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build locally
```

---

## Deploy to Vercel (recommended)

```bash
npm install -g vercel
vercel
```

Vercel auto-detects Vite — no extra configuration needed.

## Deploy to Netlify

```bash
# Build command:  npm run build
# Publish dir:    dist
```

---

## Design Decisions

### Why Vite instead of Next.js?
This is a pure client-side component with no SSR, routing, or API needs. Vite gives a faster dev experience and a smaller, simpler bundle with zero server overhead.

### Why inline SVG for the hero?
The SVG hero adapts its color palette to each month's theme automatically — no 12 separate image files needed. Replacing it with a real photo `<img>` is a one-line change.

### Why `localStorage`?
The challenge explicitly recommended client-side persistence. Notes are stored under a versioned key (`wc_notes_v2`) to avoid stale-data issues.

### Flip animation
A CSS-only `rotateX` keyframe runs on the hero and grid when navigating months. The state update fires mid-animation so the new content fades in from the "back" of the flip — no JS animation library required.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [React 18](https://react.dev/) | UI |
| [Vite 5](https://vitejs.dev/) | Build tool / dev server |
| [Tailwind CSS 3](https://tailwindcss.com/) | Utility styling |
| [DM Sans](https://fonts.google.com/specimen/DM+Sans) | Typography |
| Vanilla JS | All calendar math — no date libraries |
