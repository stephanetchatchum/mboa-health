# MBOA Health 💚

A gamified health education platform for African youth (ages 8–25) — think Duolingo, but for health literacy. Built with React + Vite + Tailwind CSS.

## Features

- **Onboarding & Auth** — swipeable intro slides, sign up / login, stored locally
- **Home Dashboard** — streak tracker, XP, feature shortcuts, continue-learning card, daily quiz
- **3D Body Explorer** — tappable organ hotspots with live info pulled from the Wikipedia API (falls back to hardcoded facts if the API fails)
- **World Illness Library** — 20 illnesses, searchable + filterable by category, detail pages pulled from Wikipedia
- **Daily Lessons** — Duolingo-style lesson map across 5 units, 5-step lessons (intro, fact, quiz, fill-in-the-blank, XP summary)
- **AI Symptom Checker** — tappable symptom pills + free text, calls the **Anthropic API** (bring your own key in Settings) with a rule-based fallback when no key is set
- **Ask a Health Expert** — searchable doctor directory + simulated chat with typing indicator
- **Mental Health Zone** — mood check-in, daily tip, 4-7-8 breathing animation, guided journal, affirmation deck
- **Achievements** — levels, badges, and a leaderboard
- **Profile & Settings** — stats, recent activity, dark mode toggle, API key field, log out
- **Subscription** — Free / Pro / Max pricing tiers

All progress (XP, streaks, completed lessons, badges, mood history, journal entries) persists in `localStorage`.

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL — the app is designed mobile-first (max width 430px, centered on desktop), so a phone-sized viewport or your browser's device toolbar gives the truest preview.

### Build for production

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

The build output lands in `dist/`.

### Deploying (Vercel / Netlify)

- **Vercel:** `npm i -g vercel && vercel` (framework preset: Vite)
- **Netlify:** drag-and-drop the `dist/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop), or connect the GitHub repo with build command `npm run build` and publish directory `dist`

### Enabling the AI Symptom Checker

The checker works out of the box with a rule-based fallback (no key needed). To use real AI responses:

1. Go to **Profile → Settings** and paste an Anthropic API key
2. The key is stored only in your browser's `localStorage` and sent directly to `api.anthropic.com` from the client

> ⚠️ For a real production launch, don't ship a raw API key field to end users — proxy the request through your own backend so the key never reaches the browser. This client-side approach is fine for a demo/MVP.

## Tech stack

- React 19 + React Router 7
- Tailwind CSS 4 (`@tailwindcss/vite`)
- Vite 8
- Wikipedia REST API (organ & illness summaries)
- Anthropic API (symptom checker, optional)

## Project structure

```
src/
  components/   BottomNav, Screen wrapper
  context/      AppContext — global state + localStorage sync
  data/         Static content: organs, illnesses, lessons, doctors, tips
  pages/        One file per screen
  utils/        Wikipedia fetch helper, symptom-checker logic
```
