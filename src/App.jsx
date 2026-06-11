import { nanoid } from "nanoid";
import { useEffect, useRef, useState } from "react";
import Confetti from "react-confetti";
import Dice from "./Dice";

function App() {
  const [dice, setDice] = useState(() => generateAllDices());

  const gameWon =
    dice.every((dice) => dice.isHeld) &&
    dice.every((dice, i, arr) => dice.value === arr[0].value);
  console.log(gameWon);

  const newGame = useRef(null);

  useEffect(() => {
    if (gameWon) newGame.current.focus();
  }, [gameWon]);

  function generateAllDices() {
    return new Array(10).fill(10).map(() => ({
      id: nanoid(),
      value: Math.ceil(Math.random() * 6),
      isHeld: false,
    }));
  }

  function hold(id) {
    setDice((prevDice) =>
      prevDice.map((dice) =>
        dice.id === id ? { ...dice, isHeld: !dice.isHeld } : dice,
      ),
    );
  }

  function rollDice() {
    gameWon
      ? setDice(() => generateAllDices())
      : setDice((prevDice) =>
          prevDice.map((dice) =>
            dice.isHeld
              ? dice
              : { ...dice, value: Math.ceil(Math.random() * 6) },
          ),
        );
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
      <section className="dice-container">{diceElements}</section>
      <button className="roll-btn" ref={newGame} onClick={rollDice}>
        {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  );
}

export default App;
