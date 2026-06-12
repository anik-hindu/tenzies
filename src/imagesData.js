import diceFive from "./assets/dice-six-faces-five.png";
import diceFour from "./assets/dice-six-faces-four.png";
import diceOne from "./assets/dice-six-faces-one.png";
import diceSix from "./assets/dice-six-faces-six.png";
import diceThree from "./assets/dice-six-faces-three.png";
import diceTwo from "./assets/dice-six-faces-two.png";

const images = [
  {
    id: 1,
    url: diceOne,
  },
  {
    id: 2,
    url: diceTwo,
  },
  {
    id: 3,
    url: diceThree,
  },
  {
    id: 4,
    url: diceFour,
  },
  {
    id: 5,
    url: diceFive,
  },
  {
    id: 6,
    url: diceSix,
  },
];

const imageMap = new Map(images.map((img) => [img.id, img.url]));

export default imageMap;
