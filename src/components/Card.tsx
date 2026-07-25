import type { JSX } from "react";
import clock from "../assets/clock.png";
import refresh from "../assets/refresh.png";

type CardProps = {
  name: string;
  value: number | string;
  img: "clock" | "refresh";
};

function Card({ name, value, img }: CardProps): JSX.Element {
  return (
    <div className="card">
      <div className="label-container">
        <img
          className="stat-icon"
          src={img === "clock" ? clock : refresh}
          alt={`${img} icon`}
        />
        <span className="stat-label">{name}</span>
      </div>
      <span className="stat-value">{value}</span>
    </div>
  );
}

export default Card;
