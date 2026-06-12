import imageMap from "../imagesData.js";

function Dice({ value, isHeld, handleClick }) {
  const styles = {
    backgroundImage: `url(${imageMap.get(value)})`,
    transition: "filter 0.2s ease",
    filter: isHeld
      ? "invert(79%) sepia(35%) saturate(738%) hue-rotate(97deg) brightness(96%) contrast(92%)"
      : "none",
  };

  console.log(styles);
  return (
    <button
      aria-label={`Die showing ${value}, ${isHeld ? "held" : "not held"}`}
      style={styles}
      className="dice-btn"
      onClick={handleClick}
    ></button>
  );
}

export default Dice;
