# HARD 30 🔥

A personal 30-day challenge tracker combining **keto meal prep**, a
**Planet Fitness gym program**, and **daily habit tracking** — styled like a
modern take on a printed paper habit tracker. Mobile-first, works offline-ish,
and all data stays on your device.

## The challenge

30 days, starting on the date you pick at first launch. Every day, seven
non-negotiables (all required for the day to count as **complete**):

1. 🥑 Keto compliant (under 25g net carbs)
2. 💪 Workout completed (per the 5-day split)
3. 💧 2–2.5L water + electrolytes
4. 📖 Read 10+ pages
5. 🧘 Self-control habit (you pick one at setup)
6. ❤️ Loving-others habit (you pick one at setup)
7. 📸 Weekly progress photo (once a week, same weekday)

Miss one and the day goes **red** — but the challenge keeps going. You track a
completion percentage and current streak, not a hard reset.

## Features

- **Dashboard** — Day X of 30, streak, completion %, today's checklist,
  today's workout, today's macros.
- **Grid view** — a 4-week paper-checklist grid: weeks as sections, days as
  columns, habits as rows of satisfying animated checkboxes.
- **Workout module** — 5-day rotating split (Shoulders+Triceps / Chest+Biceps /
  Back / Legs / Core+Cardio) with configurable rest days. Every session bakes in
  a 10-minute elliptical warm-up and cardio finishers. All exercises are Planet
  Fitness–friendly (machines, dumbbells ≤75lb, Smith machine, cables). Log
  weight × reps per set with last session's numbers shown for progressive
  overload.
- **Keto module** — 20 seeded recipes with full macros, a daily food log with a
  big net-carb counter (turns amber then red as you approach 25g), a weekly
  meal-prep batch planner with a consolidated grocery list, and a week-one
  keto-flu electrolyte checklist.
- **Progress module** — weight log with a line chart, weekly progress photos
  side-by-side (stored locally in IndexedDB), optional body measurements.
- **Design** — cream paper light theme + warm dark mode, checkbox animations
  with an optional click sound.

## Tech

- [Next.js](https://nextjs.org) (App Router) + TypeScript + Tailwind CSS 4
- **No backend, no auth, no tracking.** App data lives in `localStorage`;
  photos live in IndexedDB. The storage layer is behind a small
  `StorageAdapter` interface (`lib/storage.ts`) so a real database could be
  swapped in later without touching UI code.
- Ships as a fully static export (`output: "export"`).

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The production build:

```bash
npm run build   # static site in ./out
```

## Deploying

### Vercel

Push the repo to GitHub, import it at [vercel.com/new](https://vercel.com/new),
accept the defaults. Done — Vercel detects Next.js and handles the rest.

### GitHub Pages

Project sites are served from `https://<user>.github.io/<repo>`, so the app
needs a base path at build time:

```bash
BASE_PATH=/hard-30 npm run build
```

Then publish `./out` to Pages. The simplest automated route is a GitHub Action:

```yaml
# .github/workflows/pages.yml
name: Deploy to Pages
on: { push: { branches: [main] } }
permissions: { contents: read, pages: write, id-token: write }
jobs:
  deploy:
    environment: { name: github-pages, url: "${{ steps.deployment.outputs.page_url }}" }
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: BASE_PATH=/${{ github.event.repository.name }} npm run build
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with: { path: out }
      - id: deployment
        uses: actions/deploy-pages@v4
```

(Enable **Settings → Pages → Source: GitHub Actions** in the repo.)

## Customizing

| What | Where |
|---|---|
| Exercises, sets, reps, finishers | `lib/data/workouts.ts` |
| Recipes + macros | `lib/data/recipes.ts` |
| Net-carb limit, challenge length | `lib/types.ts` |
| Split rotation / rest-day logic | `lib/challenge.ts` |
| Theme colors | `app/globals.css` |
| Habits, photo day, rest days | in-app Settings ⚙️ |

## Data & privacy

Everything is stored on-device. There is no server. Clearing site data in your
browser erases the challenge — the **Reset all data** button in Settings does
the same on purpose.
