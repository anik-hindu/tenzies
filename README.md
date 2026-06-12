# 🎲 Tenzies

A modern implementation of the classic Tenzies dice game built with React.

The goal is simple: roll until all dice show the same value. Click individual dice to hold their value between rolls and strategically lock matching numbers until every die matches.

## Live Demo

You can play the live web application here: [Tenzies Live Demo](http://anik-hindu.github.io/tenzies).

## Screenshot

![Tenzies Gameplay](./src/assets/preview.gif)

## Features

### Core Gameplay

- Roll 10 dice
- Hold and release dice by clicking them
- Randomized dice values on every roll
- Automatic win detection

### Statistics Tracking

- Roll counter
- Real-time game timer

### User Experience

- Confetti celebration on win
- Responsive design
- Accessible keyboard interactions

## Tech Stack

- React
- JavaScript (ES6+)
- CSS3
- nanoid
- react-confetti

## How to Play

1. Click **Roll** to generate random dice values.
2. Click any die to hold its current value.
3. Continue rolling the remaining dice.
4. Try to make all dice show the same number.
5. Win with the fewest rolls and fastest time possible.

## Project Structure

```bash
src/
├── components/
│   ├── Die.jsx
│   ├── StatsCard.jsx
│   └── WinModal.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Installation

Clone the repository:

```bash
git clone https://github.com/yourusername/tenzies.git
```

Navigate into the project:

```bash
cd tenzies
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Future Improvements

- Difficulty levels
- Sound effects
- Global leaderboard
- Theme customization
- Multiplayer mode
- Game history analytics

## What I Learned

Through this project I practiced:

- React state management
- Component architecture
- Event handling
- Conditional rendering
- Timer implementation
- UI design and accessibility principles

## License

This project is open source and available under the MIT License.

## Author

Anik Saha

Frontend Developer focused on building clean, interactive, and user-friendly web applications.
