# SweetAgenda

Romantic one-page website built with React, Vite, Tailwind CSS, and Motion.

The page includes:
- a gift-style opening screen
- hero, memories, letter, wishes, and closing sections
- a scrollable daily agenda with locked surprise reveals
- one master password for all agenda items
- time-based auto-unlock for each agenda
- elegant reveal animation when an agenda opens

## Tech Stack

- React 19
- Vite
- TypeScript
- Tailwind CSS 4
- Motion
- Lucide React

## Run Locally

Requirements:
- Node.js 18+
- npm

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

The app runs on:

```text
http://localhost:3000
```

## Available Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Agenda Unlock

All agenda items use one shared master password defined in:

[`src/data.ts`](./src/data.ts)

Current key:

```ts
export const MASTER_AGENDA_PASSWORD = "SWEETAGENDA";
```

Each agenda item also has its own `unlockTime`, so it can open automatically when the scheduled time is reached.

## Main Files

- [`src/App.tsx`](./src/App.tsx): main page layout and agenda unlock flow
- [`src/data.ts`](./src/data.ts): memory photos, agenda data, and master password
- [`src/index.css`](./src/index.css): theme, fonts, and global styling
- [`src/components`](./src/components): reusable decorative and interactive sections

## Customization

To replace the placeholder agenda content, update the objects inside `DAILY_AGENDA` in `src/data.ts`:

- `time`
- `unlockTime`
- `title`
- `place`
- `tagline`
- `note`
- `image`

You can also change the master password there without touching the UI logic.
