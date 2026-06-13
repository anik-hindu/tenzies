import { nanoid } from "nanoid";
import { useEffect, useRef, useState } from "react";
import Confetti from "react-confetti";
import Card from "./components/Card";
import Dice from "./components/Dice";

function App() {
  const [dice, setDice] = useState(() => generateAllDices());
  const [rolls, setRolls] = useState(0);
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const gameWon =
    dice.every((dice) => dice.isHeld) &&
    dice.every((dice, i, arr) => dice.value === arr[0].value);

  const newGame = useRef(null);

  useEffect(() => {
    const interval =
      isRunning && setInterval(() => setTime((t) => t + 1), 1000);
    gameWon && clearInterval(interval);
    return () => clearInterval(interval);
  }, [isRunning, gameWon]);

  useEffect(() => {
    if (gameWon) {
      newGame.current.focus();
    }
  }, [gameWon]);

  function generateAllDices() {
    return new Array(10).fill(10).map(() => ({
      id: nanoid(),
      value: Math.ceil(Math.random() * 6),
      isHeld: false,
    }));
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const secs = (seconds % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };

  function hold(id) {
    setDice((prevDice) =>
      prevDice.map((dice) =>
        dice.id === id ? { ...dice, isHeld: !dice.isHeld } : dice,
      ),
    );
  }

  function rollDice() {
    if (gameWon) {
      setDice(() => generateAllDices());
      setRolls(0);
      setIsRunning(false);
      setTime(0);
    } else {
      setDice((prevDice) =>
        prevDice.map((dice) =>
          dice.isHeld ? dice : { ...dice, value: Math.ceil(Math.random() * 6) },
        ),
      );
      setRolls((prevRolls) => prevRolls + 1);
      isRunning === false && setIsRunning((prevVal) => !prevVal);
    }
  }

  const diceElements = dice.map((dice) => (
    <Dice key={dice.id} {...dice} handleClick={() => hold(dice.id)} />
  ));

  return (
    <main className="main">
      {gameWon && (
        <Confetti width={window.innerWidth} height={window.innerHeight} />
      )}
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
