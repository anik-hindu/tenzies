import images from "../imagesData.js";

function Dice({ value, isHeld, handleClick }) {
  const styles = {
    backgroundImage: `url(${images.find((img) => img.id === value).url})`,
    transition: "filter 0.2s ease",
    filter: isHeld
      ? "invert(79%) sepia(35%) saturate(738%) hue-rotate(97deg) brightness(96%) contrast(92%)"
      : "none",
  };
  return (
    <button style={styles} className="dice-btn" onClick={handleClick}></button>
  );
}

export default Dice;
