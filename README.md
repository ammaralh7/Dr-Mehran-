# Dr. Mehran apps

**Kidney ABCDE**: one patient-facing app for the ABCDE of kidney health (Albuminuria, Blood pressure, Cholesterol, Diabetes, eGFR), launching in the US.

## Mockup

Interactive mockup with sample data: [`docs/mockup/index.html`](docs/mockup/index.html)

Live page: https://ammaralh7.github.io/Dr-Mehran-/mockup/ (published from the `gh-pages` branch; add `#profile` to the link to open the sample profile)

Open it on a phone for the full-screen app, or on a computer to see it in a phone frame next to the proposal.

## Code

| Part | Folder | Status |
| --- | --- | --- |
| **Kidney ABCDE** app | [`apps/abcde`](apps/abcde) | In progress: the KidneyWell and Hypertension Hub foundations are being merged into this one app |
| Shared UI kit, theming and storage | [`packages/shared`](packages/shared) | Used by the app |

The app is built with Expo (React Native + TypeScript) for iOS and Android, in an npm workspace with the shared package. See [`docs/PLAN.md`](docs/PLAN.md) for the build plan and the decisions still open.

## Getting started

```bash
npm install                     # once, from this folder
cd apps/abcde
npx expo start
```

## Checks (all workspaces)

```bash
npm test
npm run typecheck
npm run lint
npm run format:check
```
