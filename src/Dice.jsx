function Dice({ value, isHeld, handleClick }) {
  const styles = {
    backgroundColor: isHeld ? "#59E391" : "#FFFFFF",
  };
  return (
    <button style={styles} className="dice-btn" onClick={handleClick}>
      {value}
    </button>
  );
}

export default Dice;
