# Contributing to MBOA Health

Two people, one repo. This doc exists so the rules live somewhere other than a WhatsApp thread that gets buried.

## Work split

| Track | Owner | Scope |
|---|---|---|
| **A — Learning & Content** | Stephane | 3D Body Explorer, Illness Library, Daily Lessons, XP/streak/badge logic |
| **B — Account, Care & Growth** | Teammate | Onboarding/Auth, AI Symptom Checker, Ask a Health Expert, Mental Health Zone, Profile/Settings/Subscription |

If a task doesn't obviously belong to either track, ask in the group chat before starting — don't guess and duplicate work.

## Branching

- Never commit directly to `main`.
- Branch naming: `<yourname>/<short-feature-name>`
  - e.g. `stephane/body-explorer-hotspots`, `teammate/symptom-checker-ui`
- One branch per feature/issue, not one giant branch per person.

```bash
git checkout main
git pull origin main
git checkout -b yourname/feature-name
```

## Before you start any session

```bash
git checkout main
git pull origin main
```

Always pull before you branch off or resume work. Merge conflicts are way cheaper to avoid than to resolve.

## Shared files — coordinate before touching

These files are used by both tracks. If you need to edit one, say so in the group chat first so you don't overwrite each other's changes:

- `src/context/AppContext.jsx` (global state, badges, XP logic)
- `src/App.jsx` (routing)
- `src/index.css` (design tokens / theme)
- `package.json`

Everything inside `src/pages/` for your own track's screens is yours to move fast in without asking.

## Commits

- Small, focused commits. Not "fixed stuff."
- Reference the issue you're closing: `git commit -m "Add organ hotspot tap animation, closes #4"`

## Pull requests

- Open a PR from your branch into `main` when a feature is ready — don't push straight to `main`.
- Tag the other person as reviewer.
- Wait for at least a quick look/approval before merging, even if it feels like overkill for two people — it's how you both stay aware of what changed.
- Delete the branch after merging (GitHub can do this automatically on merge).

## Running the project locally

```bash
npm install
npm run dev
```

## Before pushing

Make sure the build still passes:

```bash
npm run build
```

If it doesn't build, don't open the PR yet.
