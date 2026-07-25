# Tenzies 🎲

A dice game built with React and TypeScript. Roll until all ten dice show the same value, hold the ones you want to keep, roll the rest, and race against the clock.

## Live Demo

**[👉 Play Tenzies Live](http://anik-hindu.github.io/tenzies)**

![Tenzies Gameplay](./src/assets/preview.gif)

## How to Play

1. Click **Roll** to generate ten random dice
2. Click any die to hold its current value
3. Keep rolling the remaining dice
4. Get all ten dice to show the same number to win
5. Try to win in as few rolls and as little time as possible

## Features

- 10 dice with visual face images mapped by value
- Hold and release individual dice between rolls
- Roll counter and real-time timer
- Confetti on win with reactive window dimensions
- Auto-focus the New Game button on win for keyboard accessibility
- `aria-label` on every die for screen reader support

## What I Built and Learned

This project was built in two phases — a working React implementation, then a full migration to TypeScript.

**React**

- `useState` and derived values for game state
- `useRef` for DOM focus and interval ID management
- `useEffect` for timer logic and win detection side effects
- Custom `useWindowSize` hook for reactive confetti dimensions
- Controlled components and immutable state updates

**TypeScript**

- Typed props, state, and function signatures across every component
- `useRef<number>` for interval IDs, `useRef<HTMLButtonElement>` for DOM refs
- Literal union types for constrained prop values (`"clock" | "refresh"`)
- `Record<CardProps["img"], string>` with indexed access types
- `import type` for type-only imports
- `Map<number, string>` for O(1) dice image lookup
- Configured `tsconfig.json` for Vite + React with strict mode

**Code Quality**

- Module-level constants for values that don't depend on state or props
- `window.setInterval` for explicit browser context
- Self-closing JSX elements where no children are needed
- Consistent `die` / `dice` naming to avoid variable shadowing

## Tech Stack

- [React](https://react.dev) — UI framework
- [TypeScript](https://www.typescriptlang.org) — Type safety
- [Vite](https://vitejs.dev) — Dev server and build tool
- [nanoid](https://github.com/ai/nanoid) — Unique die IDs
- [react-confetti](https://github.com/alampros/react-confetti) — Win celebration
- Vanilla CSS — Styling

## Project Structure

```
src/
├── components/
│   ├── Dice.tsx          ← Individual die with held state and image
│   └── Card.tsx          ← Roll count and timer display
├── hooks/
│   └── useWindowSize.ts  ← Reactive window dimensions for confetti
├── types/
│   └── Die.ts            ← Shared Die type
├── assets/               ← Dice face images
├── imagesData.ts         ← Map<number, string> of dice images
├── utils.ts              ← generateAllDices, formatTime
├── App.tsx               ← Game logic and state
├── index.css             ← Global styles
└── main.tsx              ← Entry point
```

## Quick Start

```bash
git clone https://github.com/anik-hindu/tenzies.git
cd tenzies
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

## What's Next

- Difficulty levels — easy / hard dice sets
- Sound effects on hold and win
- Best score persistence with `localStorage`
- Theme customisation

## Built by Anik Saha

Frontend developer focused on building clean, accessible, and well-typed React applications.
