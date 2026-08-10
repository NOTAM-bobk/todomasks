# Bloom — Life Organizer

A Material You **Expressive** (M3) life-organizer web app: tasks, calendar,
notes/lists, and settings, wrapped in a morphing pill bottom nav.

## Structure
Flat and minimal on purpose — no `components/` or `lib/` folders:

```
index.html
vite.config.js
vercel.json
src/
  main.jsx        entry point
  App.jsx          top-level state (onboarding flag, active tab, theme)
  BottomNav.jsx     the morphing pill nav bar
  Onboarding.jsx    first-run intro carousel
  Home.jsx          dashboard
  Tasks.jsx         to-do list (add / complete / filter / delete)
  Calendar.jsx       month view with example events
  Notes.jsx          notes + lists (segmented tabs)
  Settings.jsx        profile, dark mode, notification toggles
  index.css          Material You Expressive design tokens + all styles
```

## Run locally
```
npm install
npm run dev
```

## Deploy to Vercel
Push this folder to a GitHub repo and import it in Vercel — it auto-detects
Vite. Or from the CLI:
```
npm i -g vercel
vercel
```
No environment variables are needed for this starter.

## What's real vs. placeholder
- **Tasks** is fully functional (add, complete, filter, delete) with local state.
- **Calendar** has real month/date logic; events shown are example data.
- **Home**, **Notes**, and **Settings** use example content — wire them up to
  real data next.
- Onboarding runs once (flag stored in `localStorage`), then the bottom nav
  takes over. Dark mode toggle in Settings persists too.
