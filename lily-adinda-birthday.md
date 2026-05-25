# Website Transformation Details: Adinda's Lily Birthday Tribute

This document tracks the current structure, key features, and custom behaviors for the SweetAgenda birthday website created by **Arif** for **Adinda Putri Nabillah**.

---

## Platform Details

- Aesthetic direction: elegant white lily, ivory, champagne gold, and warm romantic lighting
- Layout target: mobile-first single-page experience with a centered narrow canvas
- Tech stack: React 19, TypeScript, Vite, Tailwind CSS v4, Motion, Lucide React
- Local dev URL: `http://localhost:3000`

---

## Current File Tree

```text
/src
  ├── App.tsx
  ├── data.ts
  ├── index.css
  ├── main.tsx
  ├── types.ts
  └── components
      ├── AudioPlayer.tsx
      ├── InteractiveLetter.tsx
      ├── LilyDecorations.tsx
      ├── LilyParticles.tsx
      └── WishesSection.tsx
```

---

## Main Experience Flow

### 1. Entrance Gate

- Starts with a full-screen gift-style opening screen
- Uses lily corner decorations, bloom illustration, and soft radial luxury background
- "Open Your Gift" button dismisses the gate and starts the audio system

### 2. Core Scroll Page

The main page is a vertically scrolling romantic tribute with these sections:

1. Hero introduction
2. Opening quote
3. About her with interactive photo slider
4. Countdown section
5. Memories gallery
6. Daily agenda surprise section
7. Love letter envelope
8. Wishes section
9. Final closing coda

---

## Current Feature Notes

### `src/App.tsx`

Main application shell and interaction logic.

Current responsibilities:
- gate open animation and audio trigger
- memory photo slider
- birthday countdown timer
- daily agenda lock/unlock flow
- modal reveal state
- elegant surprise burst animation around the modal

### `src/data.ts`

Central content store.

Currently contains:
- `MASTER_AGENDA_PASSWORD`
- `MEMORY_PHOTOS`
- `DAILY_AGENDA`

Each agenda item includes:
- `id`
- `time`
- `unlockTime`
- `code`
- `title`
- `place`
- `image`
- `tagline`
- `note`

Note:
- the UI now uses one shared master password
- old per-item `code` values are still present in the data, but the active unlock flow uses `MASTER_AGENDA_PASSWORD`

### `src/components/LilyParticles.tsx`

- animated decorative background particles
- keeps the page feeling soft and alive behind the content

### `src/components/LilyDecorations.tsx`

- reusable lily-themed SVG decorations
- includes bloom, divider, and corner ornaments

### `src/components/AudioPlayer.tsx`

- handles the page audio behavior after the gift is opened

### `src/components/InteractiveLetter.tsx`

- wax-sealed envelope interaction
- reveals a private romantic letter when opened

### `src/components/WishesSection.tsx`

- dedicated wishes area for affectionate messages and interactive celebration

### `src/index.css`

- font imports
- color theme variables
- scrollbar styling
- global page behavior and utility styling

---

## Daily Agenda: Current Behavior

The daily agenda section has been upgraded significantly from the initial version.

### Front Card Behavior

- each item is shown inside one scrollable agenda section
- locked cards show:
  - agenda number
  - time
  - masked location
  - short instruction to unlock or wait
- unlocked cards show:
  - time
  - full location
  - agenda title
  - agenda note

### Unlock Logic

- all agenda items can be opened by time
- all agenda items can also be opened manually with one master password
- current master password source:

```ts
export const MASTER_AGENDA_PASSWORD = "SWEETAGENDA";
```

### Reveal Modal

When an agenda is opened:
- a modal appears with elegant gold/ivory styling
- the unlocked content includes:
  - large image
  - unlocked badge
  - title
  - tagline
  - location
  - detail note

### Surprise Motion Outside the Modal

The current version includes a surprise effect outside the modal card itself:
- large soft golden glow behind the modal
- animated sparkles around the overlay
- floating heart/petal-like elements around the screen
- reveal timing lasts around 2 to 3 seconds

This is intentionally separate from the inner card so the opening moment feels more dramatic.

---

## Visual Direction Summary

The website currently mixes:
- romantic editorial typography
- soft ivory luxury surfaces
- champagne gold highlight tones
- floral symbolism
- subtle cinematic motion
- surprise-driven interaction in the agenda section

---

## Recommended Future Cleanup

If this project continues evolving, the next cleanup candidates are:

- remove unused per-agenda `code` values if master password remains the only manual unlock path
- optionally persist unlocked agendas with `localStorage`
- replace placeholder agenda content with final real schedule
- replace temporary romantic stock imagery with final chosen visuals

---

*"A small place on the internet made only for you. From Arif, with love."*
