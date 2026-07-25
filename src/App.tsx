import { useEffect, useRef, useState } from "react";
import Confetti from "react-confetti";
import Card from "./components/Card";
import Dice from "./components/Dice";
import type { Die } from "./types/Die";

import { useWindowSize } from "./hooks/useWindowSize";
import { formatTime, generateAllDices } from "./utils";

function App() {
  // State Values
  const [dice, setDice] = useState<Die[]>(() => generateAllDices());
  const [rolls, setRolls] = useState(0);
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const size = useWindowSize();
  const newGame = useRef<HTMLButtonElement>(null);
  const intervalRef = useRef<number>(0);

  // Derived Values
  const gameWon =
    dice.every((die) => die.isHeld) &&
    dice.every((die) => die.value === dice[0]?.value);

  useEffect(() => {
    if (isRunning && !gameWon) {
      intervalRef.current = window.setInterval(
        () => setTime((prevT) => prevT + 1),
        1000,
      );
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, gameWon]);

  useEffect(() => {
    if (gameWon) {
      newGame.current?.focus();
    }
  }, [gameWon]);

  function hold(id: string): void {
    setDice((prevDice) =>
      prevDice.map((die) =>
        die.id === id ? { ...die, isHeld: !die.isHeld } : die,
      ),
    );
  }

  function startNewGame(): void {
    setDice(generateAllDices());
    setRolls(0);
    setIsRunning(false);
    setTime(0);
  }

  function rollDice(): void {
    if (gameWon) {
      startNewGame();
    } else {
      setDice((prevDice) =>
        prevDice.map((die) =>
          die.isHeld ? die : { ...die, value: Math.ceil(Math.random() * 6) },
        ),
      );
      setRolls((prevRolls) => prevRolls + 1);
      if (!isRunning) setIsRunning(true);
    }
  }

  const diceElements = dice.map((die) => (
    <Dice key={die.id} {...die} handleClick={() => hold(die.id)} />
  ));

  return (
    <main className="main">
      {gameWon && <Confetti {...size} />}
      <h1 className="title">Tenzies</h1>
      <p className="desc">
        Roll until all dice are the same. Click each die to freeze it at its
        current value between rolls.
      </p>
      <section className="dice-container" aria-live="polite">
        {diceElements}
      </section>
      <button className="roll-btn" ref={newGame} onClick={rollDice}>
        {gameWon ? "New Game" : "Roll"}
      </button>
      <section className="status">
        <Card name="Roll" value={rolls} img="refresh" />
        <Card name="Timer" value={formatTime(time)} img="clock" />
      </section>
    </main>
  );
}

export default App;
