import Dice from "./Dice";

function App() {
  return (
    <main className="main">
      <h1 className="title">Tenzies</h1>
      <p className="desc">
        Roll until all dice are the same. Click each die to freeze it at its
        current value between rolls.
      </p>
      <section className="dice-container">
        <Dice value="1" />
        <Dice value="2" />
        <Dice value="3" />
        <Dice value="4" />
        <Dice value="5" />
        <Dice value="6" />
        <Dice value="7" />
        <Dice value="8" />
        <Dice value="9" />
        <Dice value="10" />
      </section>
      <button className="roll-btn">Roll</button>
    </main>
  );
}

export default App;
