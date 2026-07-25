import type { JSX } from "react";
import imageMap from "../imagesData";

type DiceProps = {
  value: number;
  isHeld: boolean;
  handleClick: () => void;
};

function Dice({ value, isHeld, handleClick }: DiceProps): JSX.Element {
  const styles = {
    backgroundImage: `url(${imageMap.get(value)})`,
    transition: "filter 0.2s ease",
    filter: isHeld
      ? "invert(79%) sepia(35%) saturate(738%) hue-rotate(97deg) brightness(96%) contrast(92%)"
      : "none",
  };

  return (
    <button
      aria-label={`Die showing ${value}, ${isHeld ? "held" : "not held"}`}
      style={styles}
      className="dice-btn"
      onClick={handleClick}
    />
  );
}

export default Dice;
